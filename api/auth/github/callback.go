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

	// --- FIREBASE SANITIZER FIX ---
	ctx := context.Background()
	
	// Vercel එකෙන් එන Enter/Newlines ලස්සනට සකසනවා
	rawCreds := os.Getenv("FIREBASE_CREDENTIALS")
	
	// මේ පේළියෙන් JSON එකේ තියෙන ඇත්තම Newlines අයින් කරනවා
	firebaseCreds := strings.ReplaceAll(rawCreds, "\n", "\\n")
	// හැබැයි JSON එකේ වරහන් ළඟ තියෙන ඒවාට අවුලක් වෙන්න බැරි නිසා මේකත් කරනවා
	firebaseCreds = strings.ReplaceAll(firebaseCreds, "{\\n", "{")
	firebaseCreds = strings.ReplaceAll(firebaseCreds, "}\\n", "}")
	firebaseCreds = strings.ReplaceAll(firebaseCreds, ",\\n", ",")

	var credsMap map[string]interface{}
	err = json.Unmarshal([]byte(rawCreds), &credsMap) // මුලින් raw එක බලමු
	if err != nil {
		// පරණ විදිහට බැරි වුණොත් විතරක් සුද්ද කරපු එක පාවිච්චි කරනවා
		err = json.Unmarshal([]byte(firebaseCreds), &credsMap)
		if err != nil {
			http.Error(w, fmt.Sprintf("JSON Parsing Error: %v", err), http.StatusInternalServerError)
			return
		}
	}
	
	projectID, _ := credsMap["project_id"].(string)
	config := &firebase.Config{ProjectID: projectID}
	
	// මෙතනදී අපි original JSON එකේ private_key එක විතරක් fix කරලා දෙනවා
	opt := option.WithCredentialsJSON([]byte(rawCreds))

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
