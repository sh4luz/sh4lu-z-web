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

// Handler function එකේ r පරාමිතිය අනිවාර්යයෙන්ම *http.Request (Pointer) විය යුතුයි
func Handler(w http.ResponseWriter, r *http.Request) {
	
	// POST method එක විතරක් check කරනවා
	if r.Method != http.MethodPost {
		http.Error(w, "Method not allowed", http.StatusMethodNotAllowed)
		return
	}

	// JSON tags වල backticks (`) දෙපැත්තෙන්ම තියෙන්න ඕනේ
	var data struct {
		ID    string `json:"id"`
		Name  string `json:"name"`
		Phone string `json:"phone"`
	}

	// JSON එක decode කරනවා
	if err := json.NewDecoder(r.Body).Decode(&data); err != nil {
		http.Error(w, "Invalid JSON data", http.StatusBadRequest)
		return
	}

	ctx := context.Background()
	rawCreds := os.Getenv("FIREBASE_CREDENTIALS")
	
	// Vercel environment variables වල තියෙන newlines (\n) සකසනවා
	firebaseCreds := strings.ReplaceAll(rawCreds, "\\n", "\n")

	opt := option.WithCredentialsJSON([]byte(firebaseCreds))
	app, err := firebase.NewApp(ctx, nil, opt)
	if err != nil {
		http.Error(w, "Firebase Init Error: "+err.Error(), http.StatusInternalServerError)
		return
	}

	client, err := app.Firestore(ctx)
	if err != nil {
		http.Error(w, "Firestore Init Error: "+err.Error(), http.StatusInternalServerError)
		return
	}
	defer client.Close()

	// firestore.MergeAll පාවිච්චි කරලා අලුත් දත්ත update කරනවා
	_, err = client.Collection("users").Doc(data.ID).Set(ctx, map[string]interface{}{
		"username": data.Name,
		"phone":    data.Phone,
	}, firestore.MergeAll)

	if err != nil {
		http.Error(w, "Database Update Error: "+err.Error(), http.StatusInternalServerError)
		return
	}

	w.Header().Set("Content-Type", "text/plain")
	w.WriteHeader(http.StatusOK)
	w.Write([]byte("Success"))
}
