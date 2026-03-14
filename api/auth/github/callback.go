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
	code := r.URL.Query().Get("code")
	if code == "" {
		http.Error(w, "Code එකක් නැත!", http.StatusBadRequest)
		return
	}

	clientID := os.Getenv("GITHUB_CLIENT_ID")
	clientSecret := os.Getenv("GITHUB_CLIENT_SECRET")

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

	// --- FIREBASE Fixes ---
	ctx := context.Background()
	
	// Vercel එකේ Newlines handle කිරීම
	rawCreds := os.Getenv("FIREBASE_CREDENTIALS")
	firebaseCreds := strings.ReplaceAll(rawCreds, "\\n", "\n")

	// JSON එක හරියටම Parse වෙනවද බලනවා
	var credsMap map[string]interface{}
	err = json.Unmarshal([]byte(firebaseCreds), &credsMap)
	if err != nil {
		// මෙතනදී JSON එකේ තියෙන ඇත්තම අවුල පෙන්නයි
		http.Error(w, fmt.Sprintf("JSON Parsing Error: %v. Please check Vercel Env Variable.", err), http.StatusInternalServerError)
		return
	}
	
	projectID, ok := credsMap["project_id"].(string)
	if !ok || projectID == "" {
		http.Error(w, "Error: project_id not found in JSON. Check your credentials.", http.StatusInternalServerError)
		return
	}

	config := &firebase.Config{ProjectID: projectID}
	opt := option.WithCredentialsJSON([]byte(firebaseCreds))

	app, err := firebase.NewApp(ctx, config, opt)
	if err != nil {
		http.Error(w, "Firebase Setup Error: "+err.Error(), http.StatusInternalServerError)
		return
	}

	firestoreClient, err := app.Firestore(ctx)
	if err != nil {
		http.Error(w, "Firestore Error: "+err.Error(), http.StatusInternalServerError)
		return
	}
	defer firestoreClient.Close()

	docID := strconv.Itoa(user.ID)
	_, err = firestoreClient.Collection("users").Doc(docID).Set(ctx, map[string]interface{}{
		"github_id":  user.ID,
		"username":   user.Login,
		"avatar_url": user.AvatarURL,
		"email":      user.Email,
		"last_login": time.Now(),
	})
	
	if err != nil {
		http.Error(w, "Database Save Error: "+err.Error(), http.StatusInternalServerError)
		return
	}

	w.Header().Set("Content-Type", "application/json")
	json.NewEncoder(w).Encode(map[string]interface{}{
		"status":  "Success! Database Updated.",
		"user":    user.Login,
	})
}
