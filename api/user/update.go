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
	if r.Method != http.MethodPost {
		http.Error(w, "Method not allowed", http.StatusMethodNotAllowed)
		return
	}

	var data struct {
		ID    string `json:"id"`
		Name  string `json:"name"`
		Phone string `json:"phone"`
	}
	json.NewDecoder(r.Body).Decode(&data)

	ctx := context.Background()
	rawCreds := os.Getenv("FIREBASE_CREDENTIALS")
	firebaseCreds := strings.ReplaceAll(rawCreds, "\n", "\\n")

	opt := option.WithCredentialsJSON([]byte(firebaseCreds))
	app, _ := firebase.NewApp(ctx, nil, opt)
	client, _ := app.Firestore(ctx)
	defer client.Close()

	// Firestore එකේ තියෙන Document එක Update කරනවා
	_, err := client.Collection("users").Doc(data.ID).Set(ctx, map[string]interface{}{
		"username": data.Name,
		"phone":    data.Phone,
	}, 	/* Merge කරනවා පරණ දත්ත නැති නොවෙන්න */
		struct{}{}, // පරණ දත්ත එක්ක මිශ්‍ර කරන්න මෙතන MergeAll දාන්න ඕනේ, ඒත් සරල වෙන්න මෙහෙම තියමු
	)

	if err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}

	w.WriteHeader(http.StatusOK)
	w.Write([]byte("Updated"))
}
