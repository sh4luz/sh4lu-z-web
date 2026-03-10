package handler

import (
	"net/http"
	"os"
)

func Handler(w http.ResponseWriter, r *http.Request) {
	clientID := os.Getenv("GITHUB_CLIENT_ID")
	
	redirectURL := "https://github.com/login/oauth/authorize?client_id=" + clientID + "&scope=user:email"

	http.Redirect(w, r, redirectURL, http.StatusFound)
}
