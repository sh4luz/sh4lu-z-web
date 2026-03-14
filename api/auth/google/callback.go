package handler

import (
	"context"
	"encoding/json"
	"fmt"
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
	if code == "" {
		http.Error(w, "Code එකක් ලැබුණේ නැත!", http.StatusBadRequest)
		return
	}

	clientID := os.Getenv("GOOGLE_CLIENT_ID")
	clientSecret := os.Getenv("GOOGLE_CLIENT_SECRET")
	redirectURI := "https://sh4lu-z.vercel.app/api/auth/google/callback"

	// 1. Token එක ගන්නවා
	resp, err := http.PostForm("https://oauth2.googleapis.com/token", url.Values{
		"code":          {code},
		"client_id":     {clientID},
		"client_secret": {clientSecret},
		"redirect_uri":  {redirectURI},
		"grant_type":    {"authorization_code"},
	})
	
	if err != nil {
		http.Error(w, "Token Exchange Error: "+err.Error(), http.StatusInternalServerError)
		return
	}

	var tokenData map[string]interface{}
	json.NewDecoder(resp.Body).Decode(&tokenData)
	
	accessToken, ok := tokenData["access_token"].(string)
	if !ok {
		// මෙතන තමයි ගොඩක් වෙලාවට එරර් එක එන්නේ (Client ID/Secret වැරදි නම්)
		http.Error(w, fmt.Sprintf("Access Token ලබාගත නොහැක. Google ප්‍රතිචාරය: %v", tokenData), http.StatusInternalServerError)
		return
	}

	// 2. User Info ගන්නවා
	userResp, err := http.Get("https://www.googleapis.com/oauth2/v2/userinfo?access_token=" + accessToken)
	if err != nil {
		http.Error(w, "User Info Error: "+err.Error(), http.StatusInternalServerError)
		return
	}
	
	var googleUser struct {
		ID      string `json:"id"`
		Email   string `json:"email"`
		Name    string `json:"name"`
		Picture string `json:"picture"`
	}
	json.NewDecoder(userResp.Body).Decode(&googleUser)

	// 3. Firebase Save (අපි කලින් කරපු Fix එකම මෙතනටත් දැම්මා)
	ctx := context.Background()
	rawCreds := os.Getenv("FIREBASE_CREDENTIALS")
	firebaseCreds := strings.ReplaceAll(rawCreds, "\\n", "\n")
	opt := option.WithCredentialsJSON([]byte(firebaseCreds))
	
	app, err := firebase.NewApp(ctx, nil, opt)
	if err != nil {
		http.Error(w, "Firebase Setup Error: "+err.Error(), http.StatusInternalServerError)
		return
	}
	
	client, err := app.Firestore(ctx)
	if err != nil {
		http.Error(w, "Firestore Error: "+err.Error(), http.StatusInternalServerError)
		return
	}
	defer client.Close()

	docID := "google_" + googleUser.ID
	_, err = client.Collection("users").Doc(docID).Set(ctx, map[string]interface{}{
		"provider":   "google",
		"google_id":  googleUser.ID,
		"username":   googleUser.Name,
		"email":      googleUser.Email,
		"avatar_url": googleUser.Picture,
		"last_login": time.Now(),
	}, firestore.MergeAll)

	if err != nil {
		http.Error(w, "Database Save Error: "+err.Error(), http.StatusInternalServerError)
		return
	}

	// 4. Cookies & Redirect
	http.SetCookie(w, &http.Cookie{Name: "user_name", Value: googleUser.Name, Path: "/", MaxAge: 3600 * 24 * 7})
	http.SetCookie(w, &http.Cookie{Name: "user_id", Value: docID, Path: "/", MaxAge: 3600 * 24 * 7})
	http.SetCookie(w, &http.Cookie{Name: "user_avatar", Value: url.QueryEscape(googleUser.Picture), Path: "/", MaxAge: 3600 * 24 * 7})

	http.Redirect(w, r, "/", http.StatusSeeOther)
}
