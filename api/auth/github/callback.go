package handler

import (
	"context"
	"encoding/json"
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
		http.Error(w, "Code එකක් ලැබුණේ නැත!", http.StatusBadRequest)
		return
	}

	clientID := os.Getenv("GITHUB_CLIENT_ID")
	clientSecret := os.Getenv("GITHUB_CLIENT_SECRET")

	// 1. GitHub Token 
	data := url.Values{}
	data.Set("client_id", clientID)
	data.Set("client_secret", clientSecret)
	data.Set("code", code)

	reqToken, _ := http.NewRequest("POST", "https://github.com/login/oauth/access_token", strings.NewReader(data.Encode()))
	reqToken.Header.Set("Accept", "application/json")

	httpClient := &http.Client{}
	resToken, err := httpClient.Do(reqToken)
	if err != nil {
		http.Error(w, "Token Exchange Error", http.StatusInternalServerError)
		return
	}
	defer resToken.Body.Close()

	var tokenRes TokenResponse
	json.NewDecoder(resToken.Body).Decode(&tokenRes)

	// 2. GitHub User 
	reqUser, _ := http.NewRequest("GET", "https://api.github.com/user", nil)
	reqUser.Header.Set("Authorization", "Bearer "+tokenRes.AccessToken)
	reqUser.Header.Set("User-Agent", "sh4lu-z-app")

	resUser, err := httpClient.Do(reqUser)
	if err != nil {
		http.Error(w, "User Details Error", http.StatusInternalServerError)
		return
	}
	defer resUser.Body.Close()

	var user GitHubUser
	json.NewDecoder(resUser.Body).Decode(&user)

	// 3. Firebase Setup 
ctx := context.Background()
rawCreds := os.Getenv("FIREBASE_CREDENTIALS")

// Cleaning Only
firebaseCreds := strings.TrimSpace(rawCreds)
firebaseCreds = strings.Trim(firebaseCreds, "\"")

var credsMap map[string]interface{}
if err := json.Unmarshal([]byte(firebaseCreds), &credsMap); err != nil {
    w.Header().Set("Content-Type", "application/json")
    w.WriteHeader(http.StatusInternalServerError)
    json.NewEncoder(w).Encode(map[string]interface{}{
        "error":   "JSON Unmarshal Failed",
        "details": err.Error(),
        "preview": firebaseCreds[:30], 
    })
    return
}

projectID, _ := credsMap["project_id"].(string)

config := &firebase.Config{ProjectID: projectID}
opt := option.WithCredentialsJSON([]byte(firebaseCreds))

app, err := firebase.NewApp(ctx, config, opt)
if err != nil {
    http.Error(w, "Firebase Init Error: "+err.Error(), http.StatusInternalServerError)
    return
}

firestoreClient, err := app.Firestore(ctx)
if err != nil {
    w.Header().Set("Content-Type", "application/json")
    w.WriteHeader(http.StatusInternalServerError)
    json.NewEncoder(w).Encode(map[string]interface{}{
        "error":   "Firestore Connection Failed",
        "details": err.Error(),
    })
    return
}
defer firestoreClient.Close()


	//TRANSACTION & ACCOUNT LOGIC (Sequential ID
	
	var finalInternalID string

	iter := firestoreClient.Collection("users").Where("github_id", "==", user.ID).Limit(1).Documents(ctx)
	existingDoc, err := iter.Next()

	if err == iterator.Done {

		err = firestoreClient.RunTransaction(ctx, func(ctx context.Context, tx *firestore.Transaction) error {

			counterRef := firestoreClient.Collection("counters").Doc("counters")
			doc, err := tx.Get(counterRef)
			if err != nil {
				return err
			}

			val, err := doc.DataAt("last_user_id")
			if err != nil {
				return err
			}
			
			lastID := val.(int64)
			newID := lastID + 1
			finalInternalID = strconv.FormatInt(newID, 10)

			return tx.Update(counterRef, []firestore.Update{{Path: "last_user_id", Value: newID}})
		})
		
		if err != nil {
			http.Error(w, "ID Generation Transaction Failed: "+err.Error(), http.StatusInternalServerError)
			return
		}
	} else {

		finalInternalID = existingDoc.Ref.ID
	}

	_, err = firestoreClient.Collection("users").Doc(finalInternalID).Set(ctx, map[string]interface{}{
		"id":              finalInternalID,
		"username":        user.Login,
		"email":           user.Email,
		"github_id":       user.ID,
		"github_username": user.Login,
		"about":           "",
		"role":            "Member",
		"img_link":        user.AvatarURL,
		"last_login":      time.Now(),
	}, firestore.MergeAll)

	if err != nil {
		http.Error(w, "Database Save Error", http.StatusInternalServerError)
		return
	}

	http.SetCookie(w, &http.Cookie{Name: "user_name", Value: user.Login, Path: "/", MaxAge: 3600 * 24 * 7})
	http.SetCookie(w, &http.Cookie{Name: "user_id", Value: finalInternalID, Path: "/", MaxAge: 3600 * 24 * 7})
	http.SetCookie(w, &http.Cookie{Name: "user_avatar", Value: url.QueryEscape(user.AvatarURL), Path: "/", MaxAge: 3600 * 24 * 7})

	http.Redirect(w, r, "/", http.StatusSeeOther)
}
