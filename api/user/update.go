package handler

import (
	"context"
	"encoding/json"
	"net/http"
	"os"
	"strings"

	"cloud.google.com/go/firestore" // කෙලින්ම firestore එක import කරන්න ඕනේ options ගන්න
	firebase "firebase.google.com/go"
	"google.golang.org/api/option"
)

func Handler(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "Method not allowed", http.StatusMethodNotAllowed)package handler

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
	// POST Method එක විතරක් Check කරනවා
	if r.Method != http.MethodPost {
		http.Error(w, "Method not allowed", http.StatusMethodNotAllowed)
		return
	}

	// JSON එක කියවන්න කලින් Structure එක හදමු (Backticks Fix කළා)
	var data struct {
		ID    string `json:"id"`
		Name  string `json:"name"`
		Phone string `json:"phone"`
	}

	if err := json.NewDecoder(r.Body).Decode(&data); err != nil {
		http.Error(w, "Invalid JSON data", http.StatusBadRequest)
		return
	}

	ctx := context.Background()
	rawCreds := os.Getenv("FIREBASE_CREDENTIALS")
	firebaseCreds := strings.ReplaceAll(rawCreds, "\\n", "\n")

	opt := option.WithCredentialsJSON([]byte(firebaseCreds))
	app, err := firebase.NewApp(ctx, nil, opt)
	if err != nil {
		http.Error(w, "Firebase Init Error", http.StatusInternalServerError)
		return
	}

	client, err := app.Firestore(ctx)
	if err != nil {
		http.Error(w, "Firestore Init Error", http.StatusInternalServerError)
		return
	}
	defer client.Close()

	// Firestore එකේ දත්ත Update කරනවා (MergeAll පාවිච්චි කරලා)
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
		return
	}

	var data struct {
		ID    string `json:"id"
		Name  string `json:"name"
		Phone string `json:"phone"
	}
	if err := json.NewDecoder(r.Body).Decode(&data); err != nil {
		http.Error(w, "Invalid JSON", http.StatusBadRequest)
		return
	}

	ctx := context.Background()
	rawCreds := os.Getenv("FIREBASE_CREDENTIALS")
	firebaseCreds := strings.ReplaceAll(rawCreds, "\\n", "\n")

	opt := option.WithCredentialsJSON([]byte(firebaseCreds))
	app, err := firebase.NewApp(ctx, nil, opt)
	if err != nil {
		http.Error(w, "Firebase Init Error", http.StatusInternalServerError)
		return
	}

	client, err := app.Firestore(ctx)
	if err != nil {
		http.Error(w, "Firestore Init Error", http.StatusInternalServerError)
		return
	}
	defer client.Close()

	// මෙන්න මෙතන තමයි වැරැද්ද තිබ්බේ. 
	// struct{}{} වෙනුවට firestore.MergeAll දාන්න ඕනේ.
	_, err = client.Collection("users").Doc(data.ID).Set(ctx, map[string]interface{}{
		"username": data.Name,
		"phone":    data.Phone,
	}, firestore.MergeAll)

	if err != nil {
		http.Error(w, "Firestore Update Error: "+err.Error(), http.StatusInternalServerError)
		return
	}

	w.Header().Set("Content-Type", "text/plain")
	w.WriteHeader(http.StatusOK)
	w.Write([]byte("Success"))
}
