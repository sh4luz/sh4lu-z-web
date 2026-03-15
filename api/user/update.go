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
	if r.Method != http.MethodPost {
		http.Error(w, "Method not allowed", http.StatusMethodNotAllowed)
		return
	}

	var data struct {
		ID             string `json:"id"`
		Username       string `json:"username"`
		About          string `json:"about"`
		GithubUsername string `json:"github_username"`
		ImgLink        string `json:"img_link"`
		Email          string `json:"email"` // අලුතින් ඇඩ් කරන්න එවන එක
	}

	json.NewDecoder(r.Body).Decode(&data)

	ctx := context.Background()
	rawCreds := os.Getenv("FIREBASE_CREDENTIALS")
	firebaseCreds := strings.Trim(strings.TrimSpace(rawCreds), "\"")

	var credsMap map[string]interface{}
	json.Unmarshal([]byte(firebaseCreds), &credsMap)
	projectID, _ := credsMap["project_id"].(string)

	config := &firebase.Config{ProjectID: projectID}
	opt := option.WithCredentialsJSON([]byte(firebaseCreds))

	app, _ := firebase.NewApp(ctx, config, opt)
	client, _ := app.Firestore(ctx)
	defer client.Close()

	// --- ඊමේල් එක චෙක් කිරීමේ ලොජික් එක ---
	docRef := client.Collection("users").Doc(data.ID)
	doc, err := docRef.Get(ctx)
	if err != nil {
		http.Error(w, "User not found", http.StatusNotFound)
		return
	}

	updates := map[string]interface{}{
		"username":        data.Username,
		"about":           data.About,
		"github_username": data.GithubUsername,
		"img_link":        data.ImgLink,
	}

	// දැනට ඩේටාබේස් එකේ ඊමේල් එකක් නැත්නම් විතරක් අලුත් එක ඇඩ් කරනවා
	existingEmail, _ := doc.DataAt("email")
	if (existingEmail == nil || existingEmail == "") && data.Email != "" {
		updates["email"] = data.Email
	}

	_, err = docRef.Set(ctx, updates, firestore.MergeAll)
	if err != nil {
		http.Error(w, "Update Error", http.StatusInternalServerError)
		return
	}

	w.WriteHeader(http.StatusOK)
	w.Write([]byte("Success"))
}
