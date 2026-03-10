package handler

import (
	"net/http"
	"net/url"
	"os"
)

func Handler(w http.ResponseWriter, r *http.Request) {
	clientID := os.Getenv("GOOGLE_CLIENT_ID")

	redirectURI := "https://sh4lu-z.vercel.app/api/auth/google/callback"
	
	authURL := "https://accounts.google.com/o/oauth2/v2/auth?" +
		"client_id=" + clientID +
		"&redirect_uri=" + url.QueryEscape(redirectURI) +
		"&response_type=code" +
		"&scope=" + url.QueryEscape("https://www.googleapis.com/auth/userinfo.profile https://www.googleapis.com/auth/userinfo.email") +
		"&access_type=offline"

	http.Redirect(w, r, authURL, http.StatusTemporaryRedirect)
}
