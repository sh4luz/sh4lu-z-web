package handler

import (
	"context"
	"encoding/json"
	"net/http"
	"os"
	"strings"

	firebase "firebase.google.com/go"
	"google.golang.org/api/option"
)

func Handler(w http.ResponseWriter, r *http.Request) {
	// URL එකෙන් ID එක ගන්නවා (උදා: /api/user/get?id=111111111)
	userID := r.URL.Query().Get("id")
	if userID == "" {
		http.Error(w, "User ID is required", http.StatusBadRequest)
		return
	}

	ctx := context.Background()
	rawCreds := os.Getenv("FIREBASE_CREDENTIALS")
	
	// --- අර පරණ පිරිසිදු කිරීමේ ලොජික් එකමයි ---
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

	// ඩේටාබේස් එකෙන් යූසර්ගේ Document එක ගන්නවා
	doc, err := client.Collection("users").Doc(userID).Get(ctx)
	if err != nil {
		http.Error(w, "User Not Found", http.StatusNotFound)
		return
	}

	// සාර්ථක නම් JSON එකක් විදිහට දත්ත යවනවා
	w.Header().Set("Content-Type", "application/json")
	json.NewEncoder(w).Encode(doc.Data())
}
