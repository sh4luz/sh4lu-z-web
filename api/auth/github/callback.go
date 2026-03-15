package handler

import (
	"context"
	"encoding/json"
	"fmt"
	"net/http"
	"net/url"
	"os"
	"strconv"
	"strings"
	"time"

	"cloud.google.com/go/firestore"
	firebase "firebase.google.com/go"
	"google.golang.org/api/iterator"
	"google.golang.org/api/option"
)

type TokenResponse struct {
	AccessToken string `json:"access_token"`
}

type GitHubUser struct {
	Login     string `json:"login"`
	ID        int    `json:"id"`
	AvatarURL string `json:"avatar_url"`
	Email     string `json:"email"`
}

func Handler(w http.ResponseWriter, r *http.Request) {
	code := r.URL.Query().Get("code")
	if code == "" {
		http.Error(w, "Code එකක් නැත!", http.StatusBadRequest)
		return
	}

	clientID := os.Getenv("GITHUB_CLIENT_ID")
	clientSecret := os.Getenv("GITHUB_CLIENT_SECRET")

	// 1. GitHub Token ලබා ගැනීම
	data := url.Values{}
	data.Set("client_id", clientID)
	data.Set("client_secret", clientSecret)
	data.Set("code", code)

	reqToken, _ := http.NewRequest("POST", "https://github.com/login/oauth/access_token", strings.NewReader(data.Encode()))
	reqToken.Header.Set("Accept", "application/json")

	httpClient := &http.Client{}
	resToken, err := httpClient.Do(reqToken)
	if err != nil {
		http.Error(w, "Token Error", http.StatusInternalServerError)
		return
	}
	defer resToken.Body.Close()

	var tokenRes TokenResponse
	json.NewDecoder(resToken.Body).Decode(&tokenRes)

	// 2. GitHub User විස්තර ලබා ගැනීම
	reqUser, _ := http.NewRequest("GET", "https://api.github.com/user", nil)
	reqUser.Header.Set("Authorization", "Bearer "+tokenRes.AccessToken)
	reqUser.Header.Set("User-Agent", "sh4lu-z-app")

	resUser, err := httpClient.Do(reqUser)
	if err != nil {
		http.Error(w, "User Error", http.StatusInternalServerError)
		return
	}
	defer resUser.Body.Close()

	var user GitHubUser
	json.NewDecoder(resUser.Body).Decode(&user)

	// 3. FIREBASE SETUP
	ctx := context.Background()
	rawCreds := os.Getenv("FIREBASE_CREDENTIALS")
	firebaseCreds := strings.ReplaceAll(rawCreds, "\\n", "\n")

	var credsMap map[string]interface{}
	json.Unmarshal([]byte(firebaseCreds), &credsMap)
	projectID, _ := credsMap["project_id"].(string)

	config := &firebase.Config{ProjectID: projectID}
	opt := option.WithCredentialsJSON([]byte(firebaseCreds))

	app, err := firebase.NewApp(ctx, config, opt)
	firestoreClient, err := app.Firestore(ctx)
	if err != nil {
		http.Error(w, "Firestore Error", http.StatusInternalServerError)
		return
	}
	defer firestoreClient.Close()

	// ---------------------------------------------------------
	// 4. TRANSACTION & ACCOUNT LOGIC (මෙහිදී තමයි අලුත් ID එක දෙන්නේ)
	// ---------------------------------------------------------
	
	var finalInternalID string

	// මුලින්ම බලනවා මේ GitHub ID එකෙන් යූසර් කෙනෙක් දැනටමත් ඉන්නවද කියලා
	iter := firestoreClient.Collection("users").Where("github_id", "==", user.ID).Limit(1).Documents(ctx)
	existingDoc, err := iter.Next()

	if err == iterator.Done {
		// අලුත් යූසර් කෙනෙක්! Transaction එකක් හරහා අංකය වැඩි කරමු
		err = firestoreClient.RunTransaction(ctx, func(ctx context.Background(), tx *firestore.Transaction) error {
			counterRef := firestoreClient.Collection("system").Doc("counters")
			doc, err := tx.Get(counterRef)
			if err != nil {
				return err
			}

			lastID, _ := doc.DataAt("last_user_id")
			newID := lastID.(int64) + 1
			finalInternalID = strconv.FormatInt(newID, 10)

			// Counter එක Update කරනවා
			return tx.Update(counterRef, []firestore.Update{{Path: "last_user_id", Value: newID}})
		})
		if err != nil {
			http.Error(w, "ID Generation Error: "+err.Error(), http.StatusInternalServerError)
			return
		}
	} else {
		// පරණ යූසර්! එයාගේ තිබ්බ ID (111111XXX) එකම ගන්නවා
		finalInternalID = existingDoc.Ref.ID
	}

	// 5. දත්ත Firestore එකේ සේව් කිරීම
	_, err = firestoreClient.Collection("users").Doc(finalInternalID).Set(ctx, map[string]interface{}{
		"id":              finalInternalID, // අපේ පිළිවෙළට යන ID එක
		"username":        user.Login,
		"email":           user.Email,
		"github_id":       user.ID,
		"github_username": user.Login,
		"about":           "", // දැනට හිස්ව තබමු
		"role":            "Member",
		"img_link":        user.AvatarURL,
		"last_login":      time.Now(),
	}, firestore.MergeAll)

	if err != nil {
		http.Error(w, "Database Update Error", http.StatusInternalServerError)
		return
	}

	// 6. COOKIES සෙට් කර පින්තූරය Encode කර Redirect කිරීම
	http.SetCookie(w, &http.Cookie{Name: "user_name", Value: user.Login, Path: "/", MaxAge: 3600 * 24 * 7})
	http.SetCookie(w, &http.Cookie{Name: "user_id", Value: finalInternalID, Path: "/", MaxAge: 3600 * 24 * 7})
	http.SetCookie(w, &http.Cookie{Name: "user_avatar", Value: url.QueryEscape(user.AvatarURL), Path: "/", MaxAge: 3600 * 24 * 7})

	http.Redirect(w, r, "/", http.StatusSeeOther)
}
