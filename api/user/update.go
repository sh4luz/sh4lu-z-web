package handler

import (
	"context"
	"encoding/json"
	"net/http"
	"os"
	"strings"

	"cloud.google.com/go/firestore"
	firebase "firebase.google.com/go"
	"google.golang.org/api/option"
)

func Handler(w http.ResponseWriter, r *http.Request) {
	
	// 1. POST Method එක විතරක් ඉඩ දෙනවා
	if r.Method != http.MethodPost {
		http.Error(w, "Method not allowed", http.StatusMethodNotAllowed)
		return
	}

	// 2. එඩිට් කරන්න ඕනේ දත්ත ටික මෙතනට ගන්නවා
	// (id සහ email මෙතනට ගත්තත් අපි ඒවා update කරන්නේ නැහැ)
	var data struct {
		ID             string `json:"id"`
		Username       string `json:"username"`
		About          string `json:"about"`
		GithubUsername string `json:"github_username"`
		ImgLink        string `json:"img_link"`
	}

	if err := json.NewDecoder(r.Body).Decode(&data); err != nil {
		http.Error(w, "Invalid JSON data", http.StatusBadRequest)
		return
	}

	if data.ID == "" {
		http.Error(w, "User ID is required", http.StatusBadRequest)
		return
	}

	// 3. Firebase Setup (අර Clean කරන ලොජික් එකමයි)
	ctx := context.Background()
	rawCreds := os.Getenv("FIREBASE_CREDENTIALS")
	firebaseCreds := strings.TrimSpace(rawCreds)
	firebaseCreds = strings.Trim(firebaseCreds, "\"")

	var credsMap map[string]interface{}
	json.Unmarshal([]byte(firebaseCreds), &credsMap)
	projectID, _ := credsMap["project_id"].(string)

	config := &firebase.Config{ProjectID: projectID}
	opt := option.WithCredentialsJSON([]byte(firebaseCreds))

	app, err := firebase.NewApp(ctx, config, opt)
	if err != nil {
		http.Error(w, "Firebase Init Error", http.StatusInternalServerError)
		return
	}

	client, err := app.Firestore(ctx)
	if err != nil {
		http.Error(w, "Firestore Error", http.StatusInternalServerError)
		return
	}
	defer client.Close()

	// ---------------------------------------------------------
	// 4. UPDATE LOGIC (වෙනස් කරන්න පුළුවන් දේවල් විතරක්)
	// ---------------------------------------------------------
	
	updates := map[string]interface{}{
		"username":        data.Username,
		"about":           data.About,
		"github_username": data.GithubUsername,
		"img_link":        data.ImgLink,
		"last_updated":    firestore.ServerTimestamp,
	}

	// MergeAll පාවිච්චි කරන නිසා අනිත් දත්ත (ID, Email) වෙනස් වෙන්නේ නැහැ
	_, err = client.Collection("users").Doc(data.ID).Set(ctx, updates, firestore.MergeAll)

	if err != nil {
		http.Error(w, "Database Update Error", http.StatusInternalServerError)
		return
	}

	// සාර්ථකයි නම් JSON එකක් යවනවා
	w.Header().Set("Content-Type", "application/json")
	w.WriteHeader(http.StatusOK)
	json.NewEncoder(w).Encode(map[string]string{"status": "success", "message": "Profile updated successfully"})
}
