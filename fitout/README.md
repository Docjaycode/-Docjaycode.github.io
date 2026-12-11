# FITOUT

FITOUT is a responsive, installable personal styling app. The working frontend includes a local digital wardrobe, wardrobe-based outfit matching, a daily outfit edit, a calendar planner, saved looks, style inspiration, and city-based weather lookup.

## Run it

The project has no package install step. With Node.js 18 or later installed, run:

```powershell
node server.js
```

Then open [http://127.0.0.1:4173](http://127.0.0.1:4173).

## What works in this build

- Add, categorize, search, edit, favourite, and remove real wardrobe photos.
- The wardrobe uses an image-led, responsive masonry layout, with category counts, live search, sorting, favourites, and quick edit controls. A continuously moving hanger rail previews real saved pieces with smooth manual stepping, pause controls, and reduced-motion support.
- Images are resized in the browser and saved with profile details in that browser's local storage.
- Outfit matches use the pieces the user added, their occasion notes, colour labels, and selected city's weather.
- The daily outfit, saved looks, planner, profile preferences, data export, and clear-data action are interactive and persistent on the same browser.
- Weather is fetched after the user selects a city, using the Open-Meteo geocoding and forecast APIs.
- Explore keeps its curated starter gallery and can also display pins from a connected Pinterest account and products from approved retailer feeds.
- The virtual try-on screen accepts a temporary personal photo and up to five photographed wardrobe pieces. After a separate confirmation, the server sends them to FASHN Agent and displays a downloadable, realistic try-on result. Inputs are not stored by FITOUT.

## Connect Pinterest

Pinterest requires a registered developer app, API approval, and user authorization. Set up FITOUT's Pinterest connection like this:

1. Create a Pinterest developer app and request API access.
2. Register this exact redirect URI in the app: `http://127.0.0.1:4173/api/pinterest/callback`.
3. Copy `.env.example` to `.env`, then add the Pinterest app ID and secret.
4. Restart FITOUT with `node server.js` and choose **Connect Pinterest** in Explore.
5. Approve the `boards:read` and `pins:read` permissions when Pinterest asks.

FITOUT stores each browser's refreshable token in a separate file under `.fitout-private/`, keyed to a random HTTP-only browser session cookie. The local server does not serve dotfiles. Keep `.env` and `.fitout-private` private and mount `.fitout-private` to persistent storage on a hosted deployment. If FITOUT runs at another host or port, set `FITOUT_PUBLIC_URL` and `PINTEREST_REDIRECT_URI` to match the registered callback exactly.

## Connect retailer feeds

Retailer product catalogs are provided through approved publisher or affiliate programs, not a universal brand API. Apply directly to the relevant brand or its publisher network, then add the feed URL it grants you to `.env` as a JSON list. For example:

```text
FITOUT_BRAND_FEEDS=[{"brand":"Nike","format":"csv","url":"https://your-approved-feed-url"},{"brand":"Levi's","format":"xml","url":"https://your-other-approved-feed-url"}]
```

Supported feed formats are CSV, JSON, RSS and XML over HTTPS. FITOUT maps product title, product link and image, plus price, description, category and availability when present. Restart the server after editing `.env`; connected products appear in Explore and link back to the retailer feed's product page. FITOUT does not scrape brand websites.

## Enable realistic virtual try-on

FITOUT connects to the FASHN Agent API from the server, so the provider key is never sent to the browser:

1. Create a FASHN API account, purchase credits, and create an API key in its developer dashboard.
2. Set `FASHN_API_KEY` in `.env` for local use, or in the hosting provider's encrypted environment settings.
3. Restart/redeploy FITOUT. The Profile service status will show whether the provider is ready.
4. Select a full-body photo and one to five photographed wardrobe pieces in Virtual Try-On. FITOUT asks before sending the images to FASHN.

FITOUT asks FASHN for one balanced 1k outfit image. FASHN can perform multiple image operations for a full look and bills for generated steps; at this setting each image generation costs one credit, with a maximum of eight operations per request. The confirmation explains that the generation may use credits. FASHN documents that base64 inputs are deleted after the run; generated output may remain on its CDN for three days. FITOUT keeps the generated image only in the current browser tab unless the user downloads it. See [FASHN Agent Images API](https://docs.fashn.ai/api-reference/agent-images) for current behavior and pricing.

## Deploy with Docker

The project includes a Dockerfile for Node hosting that supports container deployments:

1. Build and publish the image from this project folder.
2. Set the hosting service's start command to the image default, `node server.js`.
3. Provide `FITOUT_PUBLIC_URL` with the public HTTPS address. Set Pinterest's `PINTEREST_REDIRECT_URI` to `<public-url>/api/pinterest/callback` and register that exact address in the Pinterest developer app.
4. Add provider secrets (`PINTEREST_APP_ID`, `PINTEREST_APP_SECRET`, `FASHN_API_KEY`) and approved `FITOUT_BRAND_FEEDS` in encrypted host settings.
5. Attach a persistent volume at `/app/.fitout-private`; Pinterest OAuth refresh tokens are stored there.
6. Enable HTTPS and configure the host's health check to `GET /api/health`.

The app listens on the host-provided `PORT` and `HOST`; the container defaults to `0.0.0.0:10000`.

## Deploy to Firebase App Hosting

The repository includes `apphosting.yaml`, a Node 22 `package.json`, and a lockfile. Firebase App Hosting supports apps with custom Node start scripts, though its preconfigured framework support focuses on Next.js and Angular. App Hosting requires the Blaze pay-as-you-go plan; keep a billing account owner's approval and a budget in place before enabling it. The included configuration keeps a single instance and scales it to zero when idle.

1. Connect the FITOUT source repository to Firebase App Hosting, use the repository root and `main` branch, and set the backend id to `fitout`.
2. Create or select a Firestore database in Firebase. App Hosting supplies the project configuration and a server identity; grant that identity the minimum Firestore data access needed to read/write `fitoutPrivateTokens`.
3. Add `PINTEREST_APP_ID`, `PINTEREST_APP_SECRET`, and `FASHN_API_KEY` as server secrets in the Firebase environment settings. Add `PINTEREST_REDIRECT_URI` using the final Firebase HTTPS app URL plus `/api/pinterest/callback`; register that exact URL in the Pinterest developer app.
4. Add approved retailer feed URLs to the server environment as `FITOUT_BRAND_FEEDS` JSON.
5. Confirm `/api/health` returns `{ "ok": true }`, then test Pinterest authorization and the FASHN try-on after the secrets are configured.

On App Hosting, FITOUT stores encrypted-in-transit Pinterest token records in Firestore instead of the short-lived container filesystem. FITOUT uses signed, expiring OAuth and try-on state, so callbacks and results survive a container restart. Local runs continue to keep Pinterest tokens in `.fitout-private/`.

## Integration boundary

This build runs without a FITOUT user account service. Wardrobe data stays in browser storage on the current device and does not sync between devices; Pinterest authorization is separated per browser but is not tied to a FITOUT login or recoverable across devices. On Firebase, only server-side Pinterest token records use Firestore. Retailer feed credentials and URLs belong on the server and must be issued for use on the FITOUT site. The outfit matcher remains transparent local logic. A public consumer launch still needs the account owner's hosting setup, provider secrets, approved content/affiliate permissions, and published privacy terms for the selected services.

