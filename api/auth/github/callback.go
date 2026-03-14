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
	// 1. URL එකෙන් Code එක ගන්නවා
	code := r.URL.Query().Get("code")
	if code == "" {
		http.Error(w, "Code එකක් නැත!", http.StatusBadRequest)
		return
	}

	clientID := os.Getenv("GITHUB_CLIENT_ID")
	clientSecret := os.Getenv("GITHUB_CLIENT_SECRET")

	// 2. Token එක ඉල්ලනවා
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

	// 3. GitHub User විස්තර ඉල්ලනවා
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
	
	rawCreds := os.Getenv("FIREBASE_CREDENTIALS")
	firebaseCreds := strings.ReplaceAll(rawCreds, "\n", "\\n")
	firebaseCreds = strings.ReplaceAll(firebaseCreds, "{\\n", "{")
	firebaseCreds = strings.ReplaceAll(firebaseCreds, "}\\n", "}")
	firebaseCreds = strings.ReplaceAll(firebaseCreds, ",\\n", ",")

	var credsMap map[string]interface{}
	err = json.Unmarshal([]byte(rawCreds), &credsMap) 
	if err != nil {
		err = json.Unmarshal([]byte(firebaseCreds), &credsMap)
		if err != nil {
			http.Error(w, fmt.Sprintf("JSON Parsing Error: %v", err), http.StatusInternalServerError)
			return
		}
	}
	
	projectID, _ := credsMap["project_id"].(string)
	config := &firebase.Config{ProjectID: projectID}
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

	// ---------------------------------------------------------
	// 5. BROWSER එකට COOKIES දීම සහ REDIRECT කිරීම
	// ---------------------------------------------------------
	
	// User Name Cookie
	http.SetCookie(w, &http.Cookie{
		Name:     "user_name",
		Value:    user.Login,
		Path:     "/",
		HttpOnly: false,
		Secure:   true,
		SameSite: http.SameSiteLaxMode,
		MaxAge:   3600 * 24 * 7, // දවස් 7ක් තියෙනවා
	})

	// User ID Cookie
	http.SetCookie(w, &http.Cookie{
		Name:     "user_id",
		Value:    docID,
		Path:     "/",
		HttpOnly: false,
		Secure:   true,
		SameSite: http.SameSiteLaxMode,
		MaxAge:   3600 * 24 * 7,
	})

	// Avatar URL Cookie (URL එකේ විශේෂ අකුරු තියෙන නිසා Encode කරනවා)
	http.SetCookie(w, &http.Cookie{
		Name:     "user_avatar",
		Value:    url.QueryEscape(user.AvatarURL),
		Path:     "/",
		HttpOnly: false,
		Secure:   true,
		SameSite: http.SameSiteLaxMode,
		MaxAge:   3600 * 24 * 7,
	})

	// ඔක්කොම කරලා ඉවර වෙලා, User ව ආපහු  මුල් පිටුවට හරවලා යවනවා
	http.Redirect(w, r, "/", http.StatusSeeOther)
}
