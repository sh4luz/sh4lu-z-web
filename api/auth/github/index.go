package handler

import (
	"net/http"
	"os"
)

// Vercel එකෙන් රන් කරන්නේ මේ Function එකයි
func Handler(w http.ResponseWriter, r *http.Request) {
	// Environment Variables වලින් Client ID එක ගන්නවා
	clientID := os.Getenv("GITHUB_CLIENT_ID")
	
	// GitHub Login URL එක හදනවා
	redirectURL := "https://github.com/login/oauth/authorize?client_id=" + clientID + "&scope=user:email"

	// User ව හරවලා යවනවා (Redirect)
	http.Redirect(w, r, redirectURL, http.StatusFound)
}
