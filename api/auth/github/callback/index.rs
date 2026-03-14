use vercel_runtime::{run, Body, Error, Request, Response, StatusCode};
use reqwest::Client;
use serde::{Deserialize, Serialize};
use std::env;
use url::Url;

// GitHub එකෙන් එන Token එක ගන්න Structure එක
#[derive(Deserialize)]
struct AuthResponse {
    access_token: String,
}

// User ගේ විස්තර ගන්න Structure එක
#[derive(Serialize, Deserialize)]
struct GitHubUser {
    login: String,
    id: u64,
    avatar_url: String,
    email: Option<String>,
}

#[tokio::main]
async fn main() -> Result<(), Error> {
    run(handler).await
}

pub async fn handler(req: Request) -> Result<Response<Body>, Error> {
    // 1. URL එකෙන් "code" කියන කෑල්ල ගන්නවා
    let url_str = req.uri().to_string();
    let url = Url::parse(&format!("http://localhost{}", url_str)).unwrap();
    let code = url.query_pairs().find(|(k, _)| k == "code").map(|(_, v)| v.into_owned()).unwrap_or_default();

    if code.is_empty() {
        return Ok(Response::builder().status(StatusCode::BAD_REQUEST).body(Body::from("Code එකක් නැත!"))?);
    }

    // රහස් Keys ටික ගන්නවා
    let client_id = env::var("GITHUB_CLIENT_ID").unwrap_or_default();
    let client_secret = env::var("GITHUB_CLIENT_SECRET").unwrap_or_default();
    let client = Client::new();

    // 2. Code එක දීලා Access Token එක ඉල්ලනවා
    let token_res = client.post("https://github.com/login/oauth/access_token")
        .header("Accept", "application/json")
        .form(&[
            ("client_id", client_id.as_str()),
            ("client_secret", client_secret.as_str()),
            ("code", code.as_str()),
        ])
        .send()
        .await?;

    let auth_data: AuthResponse = token_res.json().await?;

    // 3. Token එක පාවිච්චි කරලා User ගේ විස්තර (Profile) එක ගන්නවා
    let user_res = client.get("https://api.github.com/user")
        .header("Authorization", format!("Bearer {}", auth_data.access_token))
        .header("User-Agent", "sh4lu-z-app") // අනිවාර්යයි!
        .send()
        .await?;

    let user_data: GitHubUser = user_res.json().await?;

    // 4. (දැනට) ටෙස්ට් කරන්න User ගේ විස්තර ටික පේජ් එකේ පෙන්නනවා
    let json_body = serde_json::to_string_pretty(&user_data)?;

    Ok(Response::builder()
        .status(StatusCode::OK)
        .header("Content-Type", "application/json")
        .body(Body::from(json_body))?)
}
