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
	// POST Method එකෙන් විතරයි දත්ත ගන්නේ
	if r.Method != http.MethodPost {
		http.Error(w, "Method not allowed", http.StatusMethodNotAllowed)
		return
	}

	// Frontend එකෙන් එවන JSON එක කියවනවා
	var data struct {
		ID    string `json:"id"`
		Name  string `json:"name"`
		Phone string `json:"phone"`
	}
	if err := json.NewDecoder(r.Body).Decode(&data); err != nil {
		http.Error(w, "Invalid data", http.StatusBadRequest)
		return
	}

	ctx := context.Background()
	rawCreds := os.Getenv("FIREBASE_CREDENTIALS")
	firebaseCreds := strings.ReplaceAll(rawCreds, "\\n", "\n")

	opt := option.WithCredentialsJSON([]byte(firebaseCreds))
	app, _ := firebase.NewApp(ctx, nil, opt)
	client, _ := app.Firestore(ctx)
	defer client.Close()

	// Firebase එකේ තියෙන අදාළ User ව Update කරනවා
	_, err := client.Collection("users").Doc(data.ID).Set(ctx, map[string]interface{}{
		"username":   data.Name,
		"phone":      data.Phone,
	}, 	/* Merge එකෙන් පරණ දත්ත (GitHub ID, Avatar) මකන්නේ නැතුව අලුත් ඒවා එකතු කරනවා */
		struct{}{}) 

	if err != nil {
		http.Error(w, "Firestore Update Error: "+err.Error(), http.StatusInternalServerError)
		return
	}

	w.Write([]byte("Success"))
}
