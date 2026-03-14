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

	firebase "firebase.google.com/go"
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
	// 1. Code එක ගන්නවා
	code := r.URL.Query().Get("code")
	if code == "" {
		http.Error(w, "Code එකක් නැත!", http.StatusBadRequest)
		return
	}

	clientID := os.Getenv("GITHUB_CLIENT_ID")
	clientSecret := os.Getenv("GITHUB_CLIENT_SECRET")

	// 2. Token එක ගන්නවා
	data := url.Values{}
	data.Set("client_id", clientID)
	data.Set("client_secret", clientSecret)
	data.Set("code", code)

	reqToken, _ := http.NewRequest("POST", "https://github.com/login/oauth/access_token", strings.NewReader(data.Encode()))
	reqToken.Header.Set("Accept", "application/json")

	client := &http.Client{}
	resToken, err := client.Do(reqToken)
	if err != nil {
		http.Error(w, "Token Error", http.StatusInternalServerError)
		return
	}
	defer resToken.Body.Close()

	var tokenRes TokenResponse
	json.NewDecoder(resToken.Body).Decode(&tokenRes)

	// 3. GitHub User විස්තර ගන්නවා
	reqUser, _ := http.NewRequest("GET", "https://api.github.com/user", nil)
	reqUser.Header.Set("Authorization", "Bearer "+tokenRes.AccessToken)
	reqUser.Header.Set("User-Agent", "sh4lu-z-app")

	resUser, err := client.Do(reqUser)
	if err != nil {
		http.Error(w, "User Error", http.StatusInternalServerError)
		return
	}
	defer resUser.Body.Close()

	var user GitHubUser
	json.NewDecoder(resUser.Body).Decode(&user)

	// ---------------------------------------------------------
	// 4. FIREBASE DATABASE එකට සේව් කිරීම
	// ---------------------------------------------------------
	ctx := context.Background()
	firebaseCreds := os.Getenv("FIREBASE_CREDENTIALS")

	// Vercel එකේ තියෙන Key එකෙන් Firebase ලොග් වෙනවා
	opt := option.WithCredentialsJSON([]byte(firebaseCreds))
	app, err := firebase.NewApp(ctx, nil, opt)
	if err != nil {
		http.Error(w, "Firebase Setup Error", http.StatusInternalServerError)
		return
	}

	firestoreClient, err := app.Firestore(ctx)
	if err != nil {
		http.Error(w, "Firestore Error", http.StatusInternalServerError)
		return
	}
	defer firestoreClient.Close()

	// "users" කියන Collection එකේ, User ගේ ID එකෙන් Document එකක් හදනවා/අප්ඩේට් කරනවා
	docID := strconv.Itoa(user.ID)
	_, err = firestoreClient.Collection("users").Doc(docID).Set(ctx, map[string]interface{}{
		"github_id":  user.ID,
		"username":   user.Login,
		"avatar_url": user.AvatarURL,
		"email":      user.Email,
		"last_login": time.Now(),
	})
	if err != nil {
		http.Error(w, "Database Save Error", http.StatusInternalServerError)
		return
	}

	// සාර්ථකව සේව් වුණා කියලා බ්‍රවුසරේට පණිවිඩයක් යවනවා
	w.Header().Set("Content-Type", "application/json")
	json.NewEncoder(w).Encode(map[string]interface{}{
		"status":  "Success! Database Updated.",
		"user":    user.Login,
	})
}
