package handler

import (
	"context"
	"encoding/json"
	"net/http"
	"net/url"
	"os"
	"strings"
	"time"

	"cloud.google.com/go/firestore"
	firebase "firebase.google.com/go"
	"google.golang.org/api/option"
)

func Handler(w http.ResponseWriter, r *http.Request) {
	code := r.URL.Query().Get("code")
	clientID := os.Getenv("GOOGLE_CLIENT_ID")
	clientSecret := os.Getenv("GOOGLE_CLIENT_SECRET")
	redirectURI := "https://sh4lu-z-web.vercel.app/api/auth/google/callback"

	// 1. Google එකෙන් Access Token එක ගන්නවා
	resp, _ := http.PostForm("https://oauth2.googleapis.com/token", url.Values{
		"code":          {code},
		"client_id":     {clientID},
		"client_secret": {clientSecret},
		"redirect_uri":  {redirectURI},
		"grant_type":    {"authorization_code"},
	})
	
	var tokenData map[string]interface{}
	json.NewDecoder(resp.Body).Decode(&tokenData)
	accessToken, _ := tokenData["access_token"].(string)

	// 2. Token එකෙන් User ගේ නම, පින්තූරය ගන්නවා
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
	opt := option.WithCredentialsJSON([]byte(firebaseCreds))
	app, _ := firebase.NewApp(ctx, nil, opt)
	client, _ := app.Firestore(ctx)
	defer client.Close()

	// Google ID එකෙන් Document එකක් හදනවා
	docID := "google_" + googleUser.ID
	_, _ = client.Collection("users").Doc(docID).Set(ctx, map[string]interface{}{
		"provider":   "google",
		"google_id":  googleUser.ID,
		"username":   googleUser.Name,
		"email":      googleUser.Email,
		"avatar_url": googleUser.Picture,
		"last_login": time.Now(),
	}, firestore.MergeAll)

	// 4. Cookies සෙට් කරලා Home Page එකට යවනවා
	http.SetCookie(w, &http.Cookie{Name: "user_name", Value: googleUser.Name, Path: "/", MaxAge: 3600 * 24 * 7})
	http.SetCookie(w, &http.Cookie{Name: "user_id", Value: docID, Path: "/", MaxAge: 3600 * 24 * 7})
	http.SetCookie(w, &http.Cookie{Name: "user_avatar", Value: url.QueryEscape(googleUser.Picture), Path: "/", MaxAge: 3600 * 24 * 7})

	http.Redirect(w, r, "/", http.StatusSeeOther)
}
