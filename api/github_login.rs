use vercel_runtime::{run, Body, Error, Request, Response, StatusCode};
use std::env;

#[tokio::main]
async fn main() -> Result<(), Error> {
    run(handler).await
}

pub async fn handler(_req: Request) -> Result<Response<Body>, Error> {
    // Vercel Environment Variables වලින් ID එක ගන්නවා
    let client_id = env::var("GITHUB_CLIENT_ID").unwrap_or_default();
    
    // GitHub Login URL එක හදනවා (Email එක ඉල්ලනවා)
    let redirect_url = format!(
        "https://github.com/login/oauth/authorize?client_id={}&scope=user:email",
        client_id
    );

    // User ව ඒ ලින්ක් එකට Redirect කරනවා
    Ok(Response::builder()
        .status(StatusCode::FOUND)
        .header("Location", redirect_url)
        .body(Body::Empty)?)
}
