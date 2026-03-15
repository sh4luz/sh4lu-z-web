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

func Handler(w http.ResponseWriter, r *http.Request) {
	code := r.URL.Query().Get("code")
	if code == "" {
		http.Error(w, "Code එකක් ලැබුණේ නැත!", http.StatusBadRequest)
		return
	}

	clientID := os.Getenv("GOOGLE_CLIENT_ID")
	clientSecret := os.Getenv("GOOGLE_CLIENT_SECRET")
	redirectURI := "https://sh4lu-z.vercel.app/api/auth/google/callback"

	// 1. Google Token ලබා ගැනීම
	resp, err := http.PostForm("https://oauth2.googleapis.com/token", url.Values{
		"code":          {code},
		"client_id":     {clientID},
		"client_secret": {clientSecret},
		"redirect_uri":  {redirectURI},
		"grant_type":    {"authorization_code"},
	})
	if err != nil {
		http.Error(w, "Token Exchange Error", http.StatusInternalServerError)
		return
	}

	var tokenData map[string]interface{}
	json.NewDecoder(resp.Body).Decode(&tokenData)
	accessToken, _ := tokenData["access_token"].(string)

	// 2. Google User Info ලබා ගැනීම
	userResp, _ := http.Get("https://www.googleapis.com/oauth2/v2/userinfo?access_token=" + accessToken)
	var googleUser struct {
		ID      string `json:"id"`
		Email   string `json:"email"`
		Name    string `json:"name"`
		Picture string `json:"picture"`
	}
	json.NewDecoder(userResp.Body).Decode(&googleUser)

	// 3. Firebase Setup
	ctx := context.Background()
	rawCreds := os.Getenv("FIREBASE_CREDENTIALS")
	firebaseCreds := strings.ReplaceAll(rawCreds, "\\n", "\n")

	var credsMap map[string]interface{}
	json.Unmarshal([]byte(firebaseCreds), &credsMap)
	projectID, _ := credsMap["project_id"].(string)

	config := &firebase.Config{ProjectID: projectID}
	opt := option.WithCredentialsJSON([]byte(firebaseCreds))

	app, _ := firebase.NewApp(ctx, config, opt)
	client, _ := app.Firestore(ctx)
	defer client.Close()

	// ---------------------------------------------------------
	// 4. TRANSACTION & ACCOUNT LINKING (Email Anchor)
	// ---------------------------------------------------------
	
	var finalInternalID string

	// ඊමේල් එකෙන් සර්ච් කරලා පරණ යූසර් කෙනෙක්ද බලනවා
	iter := client.Collection("users").Where("email", "==", googleUser.Email).Limit(1).Documents(ctx)
	existingDoc, err := iter.Next()

	if err == iterator.Done {
		// අලුත් යූසර් කෙනෙක් - Transaction එකෙන් අලුත් ID එකක් ගමු
		err = client.RunTransaction(ctx, func(ctx context.Context, tx *firestore.Transaction) error {
			counterRef := client.Collection("counters").Doc("counters")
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
			http.Error(w, "ID Generation Error", http.StatusInternalServerError)
			return
		}
	} else {
		// පරණ යූසර් - කලින් තිබුණ ID (111111XXX) එකම ගන්නවා
		finalInternalID = existingDoc.Ref.ID
	}

	// 5. දත්ත Firestore එකේ සේව් කිරීම (MergeAll පාවිච්චි කරලා)
	_, err = client.Collection("users").Doc(finalInternalID).Set(ctx, map[string]interface{}{
		"id":              finalInternalID,
		"username":        googleUser.Name,
		"email":           googleUser.Email,
		"github_user":     "", // Google නිසා දැනට හිස්
		"about":           "",
		"role":            "Member",
		"img_link":        googleUser.Picture,
		"last_login":      time.Now(),
	}, firestore.MergeAll)

	if err != nil {
		http.Error(w, "Database Update Error", http.StatusInternalServerError)
		return
	}

	// 6. Cookies & Redirect
	http.SetCookie(w, &http.Cookie{Name: "user_name", Value: googleUser.Name, Path: "/", MaxAge: 3600 * 24 * 7})
	http.SetCookie(w, &http.Cookie{Name: "user_id", Value: finalInternalID, Path: "/", MaxAge: 3600 * 24 * 7})
	http.SetCookie(w, &http.Cookie{Name: "user_avatar", Value: url.QueryEscape(googleUser.Picture), Path: "/", MaxAge: 3600 * 24 * 7})

	http.Redirect(w, r, "/", http.StatusSeeOther)
}
