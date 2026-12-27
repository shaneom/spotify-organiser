# Spotify Likes Organiser

A browser-only tool for browsing, filtering, and removing tracks from your Spotify Liked Songs.

## Run it

Open `index.html` from the deployed GitHub Pages site or serve the repository with a local static web server. Spotify OAuth uses Authorization Code with PKCE; no client secret is stored in this repository.

The Spotify Developer Dashboard app must allow this exact redirect URI:

`https://shaneom.github.io/spotify-organiser`

## Session and API behavior

- Access and refresh tokens are kept in the current browser tab's `sessionStorage`.
- Access tokens are refreshed before expiry when possible and retried once after an API 401.
- If Spotify does not issue a refresh token, or refresh is rejected, reconnect the account.
- Spotify 429 responses are reported with the server-provided `Retry-After` delay.
- Track-list responses are checked before being rendered.
- Batch removals update the local list after each successful batch, so a later failure does not pretend earlier removals were rolled back.

The app requests `user-library-read` and `user-library-modify`. Removing liked songs is destructive and requires user confirmation.

## Security notes

This is a static client-side application. The Spotify client ID is public by design; never add a Spotify client secret to this repository. Tokens are browser session data, not server-side secrets. Use HTTPS for the deployed page.
