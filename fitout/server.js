const http = require("node:http");
const fs = require("node:fs");
const path = require("node:path");
const crypto = require("node:crypto");

const root = path.resolve(__dirname);
const privateData = path.join(root, ".fitout-private");
let brandFeedCache = { expiresAt: 0, products: [], feeds: [] };
let tryOnWindowStartedAt = Date.now();
let tryOnRequestsThisHour = 0;
let tryOnRequestsInFlight = 0;
let googleAccessTokenCache = { value: "", expiresAt: 0 };

function loadLocalEnvironment() {
  try {
    const lines = fs.readFileSync(path.join(root, ".env"), "utf8").split(/\r?\n/);
    lines.forEach(line => {
      const match = line.match(/^\s*([A-Z_][A-Z0-9_]*)\s*=\s*(.*?)\s*$/);
      if (!match || process.env[match[1]] !== undefined) return;
      let value = match[2];
      if ((value.startsWith('"') && value.endsWith('"')) || (value.startsWith("'") && value.endsWith("'"))) value = value.slice(1, -1);
      process.env[match[1]] = value;
    });
  } catch { /* Environment variables can also be supplied by the host. */ }
}
loadLocalEnvironment();

const port = Number(process.env.PORT || 4173);
const host = process.env.HOST || "127.0.0.1";
const appOrigin = String(process.env.FITOUT_PUBLIC_URL || `http://127.0.0.1:${port}`).replace(/\/$/, "");
const mimeTypes = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".webmanifest": "application/manifest+json; charset=utf-8",
  ".svg": "image/svg+xml"
};
const publicFiles = new Set([
  "/index.html",
  "/styles.css",
  "/app.js",
  "/sw.js",
  "/manifest.webmanifest",
  "/assets/fitout-mark.svg",
  "/assets/jsQR.js"
]);

function sendJson(response, status, body) {
  response.writeHead(status, { "Content-Type": "application/json; charset=utf-8", "Cache-Control": "no-store", "X-Content-Type-Options": "nosniff" });
  response.end(JSON.stringify(body));
}

function sendHtml(response, status, title, message) {
  const safeTitle = escapeHtml(title);
  const safeMessage = escapeHtml(message);
  response.writeHead(status, { "Content-Type": "text/html; charset=utf-8", "Cache-Control": "no-store", "X-Content-Type-Options": "nosniff" });
  response.end(`<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${safeTitle} · FITOUT</title><body style="font:16px/1.6 system-ui,sans-serif;max-width:620px;margin:12vh auto;padding:24px;color:#35372f;background:#faf9f6"><p style="letter-spacing:.12em;color:#8e7951;font-size:12px">FITOUT</p><h1>${safeTitle}</h1><p>${safeMessage}</p><a href="/" style="color:#706246">Return to FITOUT</a></body></html>`);
}

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, char => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[char]);
}

function pinterestConfigured() {
  return Boolean(process.env.PINTEREST_APP_ID && process.env.PINTEREST_APP_SECRET);
}

function pinterestRedirectUri(request) {
  if (process.env.PINTEREST_REDIRECT_URI) return process.env.PINTEREST_REDIRECT_URI;
  if (process.env.FITOUT_PUBLIC_URL) return `${appOrigin}/api/pinterest/callback`;
  const forwardedProtocol = String(request?.headers["x-forwarded-proto"] || "").split(",")[0].trim();
  const protocol = forwardedProtocol === "https" || request?.socket?.encrypted ? "https" : "http";
  const forwardedHost = String(request?.headers["x-forwarded-host"] || "").split(",")[0].trim();
  const requestHost = String(request?.headers.host || "").trim();
  const host = forwardedHost || requestHost || `127.0.0.1:${port}`;
  return `${protocol}://${host}/api/pinterest/callback`;
}

function browserSession(request, response) {
  const cookie = String(request.headers.cookie || "").split(";").map(value => value.trim()).find(value => value.startsWith("fitout_sid="));
  const existing = cookie?.slice("fitout_sid=".length) || "";
  if (/^[a-f0-9]{64}$/.test(existing)) return existing;
  const sessionId = crypto.randomBytes(32).toString("hex");
  const secure = appOrigin.startsWith("https:") || String(request.headers["x-forwarded-proto"] || "").split(",")[0].trim() === "https" ? "; Secure" : "";
  response.setHeader("Set-Cookie", `fitout_sid=${sessionId}; Path=/; HttpOnly; SameSite=Lax; Max-Age=31536000${secure}`);
  return sessionId;
}

function pinterestTokenFile(sessionId) {
  return path.join(privateData, `pinterest-${sessionId}.json`);
}

function fashnConfigured() {
  return Boolean(process.env.FASHN_API_KEY);
}

function getBrandFeedConfigs() {
  try {
    const parsed = JSON.parse(process.env.FITOUT_BRAND_FEEDS || "[]");
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(feed => {
      if (!feed || typeof feed.brand !== "string" || !feed.brand.trim() || typeof feed.url !== "string") return false;
      try { return new URL(feed.url).protocol === "https:"; } catch { return false; }
    }).slice(0, 30).map(feed => ({
      brand: feed.brand.trim().slice(0, 50),
      url: feed.url,
      format: ["csv", "json", "rss", "xml"].includes(String(feed.format || "").toLowerCase()) ? String(feed.format).toLowerCase() : "auto",
      headers: feed.headers && typeof feed.headers === "object" && !Array.isArray(feed.headers) ? feed.headers : {}
    }));
  } catch { return []; }
}

function firebaseProjectId() {
  if (process.env.FITOUT_USE_FIRESTORE !== "true") return "";
  try {
    const config = JSON.parse(process.env.FIREBASE_CONFIG || "{}");
    const projectId = String(config.projectId || process.env.GCLOUD_PROJECT || process.env.GOOGLE_CLOUD_PROJECT || "");
    return /^[a-z0-9-]{3,63}$/.test(projectId) ? projectId : "";
  } catch { return ""; }
}

async function googleServiceAccessToken() {
  if (googleAccessTokenCache.expiresAt > Date.now() + 60_000) return googleAccessTokenCache.value;
  const response = await fetch("http://metadata.google.internal/computeMetadata/v1/instance/service-accounts/default/token", {
    headers: { "Metadata-Flavor": "Google" },
    signal: AbortSignal.timeout(3000)
  });
  const payload = await response.json().catch(() => ({}));
  if (!response.ok || typeof payload.access_token !== "string") throw new Error("Firebase private storage could not authenticate this server.");
  googleAccessTokenCache = { value: payload.access_token, expiresAt: Date.now() + Number(payload.expires_in || 300) * 1000 };
  return googleAccessTokenCache.value;
}

function firestoreDocumentUrl(projectId, collection, documentId) {
  return `https://firestore.googleapis.com/v1/projects/${encodeURIComponent(projectId)}/databases/(default)/documents/${collection}/${encodeURIComponent(documentId)}`;
}

function firestoreTokenDocumentId(sessionId) {
  return crypto.createHash("sha256").update(sessionId).digest("hex");
}

async function firestoreRequest(url, options = {}) {
  const token = await googleServiceAccessToken();
  const response = await fetch(url, {
    ...options,
    headers: { Authorization: `Bearer ${token}`, Accept: "application/json", ...(options.body ? { "Content-Type": "application/json" } : {}), ...options.headers },
    signal: AbortSignal.timeout(10000)
  });
  const payload = await response.json().catch(() => ({}));
  return { response, payload };
}

function firestoreTokenValues(tokens) {
  return { fields: {
    access_token: { stringValue: tokens.access_token },
    refresh_token: { stringValue: tokens.refresh_token || "" },
    expires_at: { integerValue: String(Number(tokens.expires_at || 0)) },
    received_at: { integerValue: String(Number(tokens.received_at || 0)) },
    expires_in: { integerValue: String(Number(tokens.expires_in || 0)) }
  } };
}

async function readPinterestTokens(sessionId) {
  const projectId = firebaseProjectId();
  if (process.env.FITOUT_USE_FIRESTORE === "true" && !projectId) throw new Error("Firebase server storage is not configured with a project ID.");
  if (projectId) {
    const { response, payload } = await firestoreRequest(firestoreDocumentUrl(projectId, "fitoutPrivateTokens", firestoreTokenDocumentId(sessionId)));
    if (response.status === 404) return null;
    if (!response.ok) throw new Error("Pinterest's secure account storage could not be reached. Check the Firebase Firestore setup.");
    const fields = payload.fields || {};
    return typeof fields.access_token?.stringValue === "string" ? {
      access_token: fields.access_token.stringValue,
      refresh_token: fields.refresh_token?.stringValue || "",
      expires_at: Number(fields.expires_at?.integerValue || 0),
      received_at: Number(fields.received_at?.integerValue || 0),
      expires_in: Number(fields.expires_in?.integerValue || 0)
    } : null;
  }
  try {
    const tokens = JSON.parse(fs.readFileSync(pinterestTokenFile(sessionId), "utf8"));
    return tokens && typeof tokens.access_token === "string" ? tokens : null;
  } catch { return null; }
}

async function writePinterestTokens(sessionId, tokens) {
  const projectId = firebaseProjectId();
  if (process.env.FITOUT_USE_FIRESTORE === "true" && !projectId) throw new Error("Firebase server storage is not configured with a project ID.");
  if (projectId) {
    const { response } = await firestoreRequest(firestoreDocumentUrl(projectId, "fitoutPrivateTokens", firestoreTokenDocumentId(sessionId)), { method: "PATCH", body: JSON.stringify(firestoreTokenValues(tokens)) });
    if (!response.ok) throw new Error("Pinterest's secure account storage could not save the connection. Check Firebase Firestore permissions.");
    return;
  }
  await fs.promises.mkdir(privateData, { recursive: true });
  await fs.promises.writeFile(pinterestTokenFile(sessionId), JSON.stringify(tokens, null, 2), { mode: 0o600 });
}

async function clearPinterestTokens(sessionId) {
  const projectId = firebaseProjectId();
  if (process.env.FITOUT_USE_FIRESTORE === "true" && !projectId) throw new Error("Firebase server storage is not configured with a project ID.");
  if (projectId) {
    const { response } = await firestoreRequest(firestoreDocumentUrl(projectId, "fitoutPrivateTokens", firestoreTokenDocumentId(sessionId)), { method: "DELETE" });
    if (!response.ok && response.status !== 404) throw new Error("Pinterest's secure account connection could not be removed from Firebase storage.");
    return;
  }
  try { fs.unlinkSync(pinterestTokenFile(sessionId)); } catch { /* The connection was already cleared. */ }
}

function signPayload(payload, secret) {
  const encoded = Buffer.from(JSON.stringify(payload)).toString("base64url");
  const signature = crypto.createHmac("sha256", secret).update(encoded).digest("base64url");
  return `${encoded}.${signature}`;
}

function verifySignedPayload(value, secret) {
  const [encoded, signature, extra] = String(value || "").split(".");
  if (!encoded || !signature || extra !== undefined) return null;
  const expected = crypto.createHmac("sha256", secret).update(encoded).digest();
  let supplied;
  try { supplied = Buffer.from(signature, "base64url"); } catch { return null; }
  if (supplied.length !== expected.length || !crypto.timingSafeEqual(supplied, expected)) return null;
  try { return JSON.parse(Buffer.from(encoded, "base64url").toString("utf8")); } catch { return null; }
}

async function pinterestTokenRequest(body) {
  const basic = Buffer.from(`${process.env.PINTEREST_APP_ID}:${process.env.PINTEREST_APP_SECRET}`).toString("base64");
  const response = await fetch("https://api.pinterest.com/v5/oauth/token", {
    method: "POST",
    headers: { Authorization: `Basic ${basic}`, "Content-Type": "application/x-www-form-urlencoded", Accept: "application/json" },
    body: new URLSearchParams(body),
    signal: AbortSignal.timeout(15000)
  });
  const payload = await response.json().catch(() => ({}));
  if (!response.ok || !payload.access_token) throw new Error("Pinterest could not complete authorization. Check the app credentials and exact redirect URI.");
  return payload;
}

async function getPinterestAccessToken(sessionId) {
  if (!pinterestConfigured()) throw new Error("Pinterest app setup is required before it can connect.");
  let tokens = await readPinterestTokens(sessionId);
  if (!tokens) throw new Error("Connect a Pinterest account to load its pins.");
  if (Number(tokens.expires_at || 0) > Date.now() + 5 * 60 * 1000) return tokens.access_token;
  if (!tokens.refresh_token) {
    await clearPinterestTokens(sessionId);
    throw new Error("Pinterest authorization expired. Reconnect the account to continue.");
  }
  try {
    const refreshed = await pinterestTokenRequest({ grant_type: "refresh_token", refresh_token: tokens.refresh_token, scope: "boards:read pins:read" });
    tokens = { ...tokens, ...refreshed, refresh_token: refreshed.refresh_token || tokens.refresh_token, received_at: Date.now(), expires_at: Date.now() + Number(refreshed.expires_in || 0) * 1000 };
    await writePinterestTokens(sessionId, tokens);
    return tokens.access_token;
  } catch {
    await clearPinterestTokens(sessionId);
    throw new Error("Pinterest authorization expired. Reconnect the account to continue.");
  }
}

function selectPinterestImage(pin) {
  const images = pin?.media?.images || pin?.images || {};
  const priority = ["600x", "400x300", "150x150", "originals"];
  for (const key of priority) if (images[key]?.url) return images[key].url;
  return Object.values(images).find(image => image && image.url)?.url || "";
}

function normalizePinterestPin(pin) {
  const id = String(pin?.id || "");
  const image = selectPinterestImage(pin);
  if (!id || !image) return null;
  const url = value => { try { const parsed = new URL(String(value || "")); return ["http:", "https:"].includes(parsed.protocol) ? parsed.href : ""; } catch { return ""; } };
  return {
    id: `pinterest-${id}`,
    provider: "Pinterest",
    title: String(pin.title || pin.alt_text || "Saved Pinterest style").slice(0, 120),
    text: String(pin.description || pin.alt_text || "A look saved to your Pinterest account.").slice(0, 500),
    image: url(image),
    link: url(pin.link) || `https://www.pinterest.com/pin/${encodeURIComponent(id)}/`,
    createdAt: String(pin.created_at || "")
  };
}

async function getPinterestPins(sessionId) {
  const token = await getPinterestAccessToken(sessionId);
  const pins = [];
  let bookmark = "";
  for (let page = 0; page < 5; page += 1) {
    const url = new URL("https://api.pinterest.com/v5/pins");
    url.searchParams.set("page_size", "100");
    if (bookmark) url.searchParams.set("bookmark", bookmark);
    const response = await fetch(url, { headers: { Authorization: `Bearer ${token}`, Accept: "application/json" }, signal: AbortSignal.timeout(15000) });
    const payload = await response.json().catch(() => ({}));
    if (!response.ok) {
      if (response.status === 401) await clearPinterestTokens(sessionId);
      throw new Error(response.status === 401 ? "Pinterest authorization expired. Reconnect the account to continue." : "Pinterest could not load pins right now.");
    }
    pins.push(...(Array.isArray(payload.items) ? payload.items.map(normalizePinterestPin).filter(Boolean) : []));
    bookmark = String(payload.bookmark || "");
    if (!bookmark) break;
  }
  return pins.slice(0, 500);
}

function csvRows(source) {
  const rows = [];
  let row = [];
  let cell = "";
  let quoted = false;
  const text = String(source || "").replace(/^\uFEFF/, "");
  for (let index = 0; index < text.length; index += 1) {
    const char = text[index];
    if (quoted && char === '"' && text[index + 1] === '"') { cell += '"'; index += 1; }
    else if (char === '"') quoted = !quoted;
    else if (!quoted && char === ",") { row.push(cell); cell = ""; }
    else if (!quoted && (char === "\n" || char === "\r")) {
      if (char === "\r" && text[index + 1] === "\n") index += 1;
      row.push(cell); cell = "";
      if (row.some(value => value.trim())) rows.push(row);
      row = [];
    } else cell += char;
  }
  if (cell || row.length) { row.push(cell); if (row.some(value => value.trim())) rows.push(row); }
  if (rows.length < 2) return [];
  const headers = rows.shift().map(value => value.trim().toLowerCase().replace(/[\s-]+/g, "_").replace(/[^a-z0-9_]/g, ""));
  return rows.map(values => Object.fromEntries(headers.map((header, index) => [header, values[index] || ""])));
}

function decodeXmlText(value) {
  return String(value || "").replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, "$1").replace(/&#(\d+);/g, (_, number) => String.fromCodePoint(Number(number))).replace(/&#x([0-9a-f]+);/gi, (_, number) => String.fromCodePoint(parseInt(number, 16))).replace(/&amp;/g, "&").replace(/&quot;/g, '"').replace(/&apos;|&#39;/g, "'").replace(/&lt;/g, "<").replace(/&gt;/g, ">").trim();
}

function xmlTag(block, wanted) {
  const tagPattern = wanted.map(tag => tag.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")).join("|");
  const match = String(block || "").match(new RegExp(`<(?:(?:[\\w.-]+):)?(?:${tagPattern})(?:\\s[^>]*)?>([\\s\\S]*?)<\\/(?:(?:[\\w.-]+):)?(?:${tagPattern})\\s*>`, "i"));
  return decodeXmlText(match?.[1] || "");
}

function xmlAttr(block, wantedTags, attr) {
  const tags = wantedTags.map(tag => tag.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")).join("|");
  const match = String(block || "").match(new RegExp(`<(?:(?:[\\w.-]+):)?(?:${tags})\\b[^>]*\\b${attr}=["']([^"']+)["'][^>]*\\/?\\s*>`, "i"));
  return decodeXmlText(match?.[1] || "");
}

function xmlRows(source) {
  const entries = [...String(source || "").matchAll(/<(?:item|entry)\b[^>]*>([\s\S]*?)<\/(?:item|entry)\s*>/gi)].map(match => match[1]);
  return entries.map(block => ({
    title: xmlTag(block, ["title"]),
    description: xmlTag(block, ["description", "summary"]),
    link: xmlTag(block, ["link", "product_url"] ) || xmlAttr(block, ["link"], "href"),
    image_link: xmlTag(block, ["image_link", "image", "thumbnail"] ) || xmlAttr(block, ["enclosure", "content"], "url"),
    price: xmlTag(block, ["price"]),
    brand: xmlTag(block, ["brand"]),
    availability: xmlTag(block, ["availability"]),
    product_type: xmlTag(block, ["product_type", "category"])
  }));
}

function productValue(product, keys) {
  const entries = Object.entries(product || {});
  for (const key of keys) {
    const normalized = key.toLowerCase().replace(/[^a-z0-9]/g, "");
    const value = entries.find(([name]) => name.toLowerCase().replace(/[^a-z0-9]/g, "") === normalized)?.[1];
    if (value !== undefined && value !== null && String(value).trim()) return String(value).trim();
  }
  return "";
}

function normalizeBrandProduct(product, fallbackBrand) {
  const text = productValue(product, ["title", "product_name", "name", "item_name", "product_title"]);
  const link = productValue(product, ["link", "product_url", "product_link", "url", "affiliate_url"]);
  const image = productValue(product, ["image_link", "image_url", "image", "image_src", "main_image"]);
  const safeHttpUrl = value => { try { const parsed = new URL(value); return ["http:", "https:"].includes(parsed.protocol) ? parsed.href : ""; } catch { return ""; } };
  const href = safeHttpUrl(link);
  const photo = safeHttpUrl(image);
  if (!text || !href || !photo) return null;
  return {
    id: `brand-${crypto.createHash("sha1").update(`${fallbackBrand}|${href}`).digest("hex").slice(0, 16)}`,
    provider: String(fallbackBrand).slice(0, 50),
    title: text.slice(0, 140),
    text: productValue(product, ["description", "short_description", "product_description", "summary"]).slice(0, 500),
    image: photo,
    link: href,
    price: productValue(product, ["price", "sale_price", "current_price"]).slice(0, 50),
    category: productValue(product, ["product_type", "category", "category_name"]).slice(0, 80),
    availability: productValue(product, ["availability", "stock_status"]).slice(0, 40)
  };
}

function parseBrandFeed(body, contentType, format) {
  const type = format === "auto" ? (/json/i.test(contentType) ? "json" : /xml|rss|atom/i.test(contentType) ? "xml" : "csv") : format;
  if (type === "json") {
    const payload = JSON.parse(body);
    const rows = Array.isArray(payload) ? payload : payload.products || payload.items || payload.results || payload.data || [];
    return Array.isArray(rows) ? rows : [];
  }
  if (type === "rss" || type === "xml") return xmlRows(body);
  return csvRows(body);
}

async function getBrandProducts(forceRefresh = false) {
  if (!forceRefresh && brandFeedCache.expiresAt > Date.now()) return brandFeedCache;
  const configs = getBrandFeedConfigs();
  if (!configs.length) return (brandFeedCache = { expiresAt: Date.now() + 60000, products: [], feeds: [] });
  const outcomes = await Promise.all(configs.map(async feed => {
    try {
      const response = await fetch(feed.url, { headers: { Accept: "application/json,text/csv,application/xml,text/xml;q=0.9,*/*;q=0.5", "User-Agent": "FITOUT-feed-reader/1.0", ...feed.headers }, signal: AbortSignal.timeout(18000) });
      if (!response.ok) throw new Error("Feed unavailable");
      const body = await response.text();
      if (body.length > 8 * 1024 * 1024) throw new Error("Feed file is too large");
      const contentType = response.headers.get("content-type") || "";
      const products = parseBrandFeed(body, contentType, feed.format).map(item => normalizeBrandProduct(item, feed.brand)).filter(Boolean).slice(0, 500);
      return { brand: feed.brand, ok: true, products };
    } catch (error) {
      return { brand: feed.brand, ok: false, error: error.name === "TimeoutError" ? "Feed request timed out" : "Feed could not be loaded", products: [] };
    }
  }));
  const products = outcomes.flatMap(feed => feed.products).slice(0, 1000);
  brandFeedCache = { expiresAt: Date.now() + 10 * 60 * 1000, products, feeds: outcomes.map(({ brand, ok, error }) => ({ brand, connected: ok, error: error || "" })) };
  return brandFeedCache;
}

async function readJsonBody(request, maxBytes = 26 * 1024 * 1024) {
  const chunks = [];
  let size = 0;
  for await (const chunk of request) {
    size += chunk.length;
    if (size > maxBytes) {
      const error = new Error("The selected images are too large. Choose a smaller set of photos.");
      error.statusCode = 413;
      throw error;
    }
    chunks.push(chunk);
  }
  try { return JSON.parse(Buffer.concat(chunks).toString("utf8")); }
  catch {
    const error = new Error("The try-on request could not be read. Please try again.");
    error.statusCode = 400;
    throw error;
  }
}

function validateTryOnImage(image) {
  return typeof image === "string" && /^data:image\/(?:jpeg|png|webp);base64,[a-z0-9+/=]+$/i.test(image) && image.length <= 10 * 1024 * 1024;
}

async function startRealisticTryOn(images) {
  const response = await fetch("https://api.fashn.ai/v1/agent/images/run", {
    method: "POST",
    headers: { Authorization: `Bearer ${process.env.FASHN_API_KEY}`, "Content-Type": "application/json", Accept: "application/json" },
    body: JSON.stringify({
      prompt: "Create one realistic full-body virtual try-on photograph. The first image is the person. The following images are the exact clothing and wearable pieces selected from their wardrobe. Dress the person in a coordinated complete look using every compatible selected piece. Preserve the person's identity, face, skin tone, body shape, pose and the original photo's background. Reproduce the clothing accurately and naturally; do not invent logos, change the person's identity, or add garments that are not in the reference images. Show the complete outfit clearly.",
      images,
      resolution: "1k",
      generation_mode: "balanced",
      return_base64: true
    }),
    signal: AbortSignal.timeout(20000)
  });
  const result = await response.json().catch(() => ({}));
  if (!response.ok || !result.id) {
    const reason = String(result.error?.message || result.error || "").toLowerCase();
    if (response.status === 402 || reason.includes("credit")) throw new Error("The try-on service needs available credits. Add credits to the connected FASHN account, then try again.");
    throw new Error("The try-on provider could not create this look. Try a clear full-body photo and garment images on a plain background.");
  }
  return String(result.id);
}

async function getRealisticTryOnResult(runId) {
  const response = await fetch(`https://api.fashn.ai/v1/agent/status/${encodeURIComponent(runId)}`, {
    headers: { Authorization: `Bearer ${process.env.FASHN_API_KEY}`, Accept: "application/json" },
    signal: AbortSignal.timeout(15000)
  });
  const result = await response.json().catch(() => ({}));
  if (!response.ok) throw new Error("The try-on provider status could not be checked. Please try again.");
  if (result.status === "processing") return { status: "processing" };
  if (result.status === "failed") return { status: "failed", error: "The try-on provider could not create this look. Try a clear full-body photo and garment images on a plain background." };
  const image = (result.predictions || []).filter(prediction => prediction.status === "completed").flatMap(prediction => prediction.results || []).find(value => typeof value === "string" && value.startsWith("data:image/"));
  if (!image) return { status: "failed", error: "The try-on provider did not return an image. Please try again with different photos." };
  return { status: "completed", image, creditsUsed: Number(result.credits_used || 0) };
}

async function handleApi(request, response, url) {
  if (url.pathname === "/api/health" && request.method === "GET") {
    sendJson(response, 200, { ok: true, service: "FITOUT" });
    return;
  }
  if (url.pathname === "/api/tryon" && request.method === "POST") {
    if (!fashnConfigured()) { sendJson(response, 503, { error: "Realistic try-on is not connected yet. Add FASHN_API_KEY to the server environment first." }); return; }
    const sessionId = browserSession(request, response);
    const now = Date.now();
    if (now - tryOnWindowStartedAt >= 60 * 60 * 1000) { tryOnWindowStartedAt = now; tryOnRequestsThisHour = 0; }
    const configuredMax = Number(process.env.FITOUT_TRYON_MAX_PER_HOUR || 20);
    const maxRequests = Number.isFinite(configuredMax) ? Math.max(1, Math.min(100, configuredMax)) : 20;
    if (tryOnRequestsThisHour >= maxRequests || tryOnRequestsInFlight >= 2) { sendJson(response, 429, { error: "The try-on service is at its short-term usage limit. Please try again later." }); return; }
    let reserved = false;
    try {
      const body = await readJsonBody(request);
      if (body?.consent !== true) { sendJson(response, 400, { error: "Confirm image sharing before starting a realistic try-on." }); return; }
      if (!Array.isArray(body.images) || body.images.length < 2 || body.images.length > 6 || body.images.some(image => !validateTryOnImage(image))) {
        sendJson(response, 400, { error: "Choose one full-body photo and one to five wardrobe pieces with clear photos." });
        return;
      }
      if (tryOnRequestsThisHour >= maxRequests || tryOnRequestsInFlight >= 2) { sendJson(response, 429, { error: "The try-on service is at its short-term usage limit. Please try again later." }); return; }
      tryOnRequestsInFlight += 1;
      reserved = true;
      const runId = await startRealisticTryOn(body.images);
      tryOnRequestsThisHour += 1;
      const runToken = signPayload({ id: runId, sessionId, expiresAt: Date.now() + 30 * 60 * 1000 }, process.env.FASHN_API_KEY);
      sendJson(response, 202, { id: runId, runToken, status: "processing" });
    } catch (error) {
      sendJson(response, error.statusCode || 502, { error: error.message || "Realistic try-on is temporarily unavailable." });
    } finally { if (reserved) tryOnRequestsInFlight = Math.max(0, tryOnRequestsInFlight - 1); }
    return;
  }
  if (url.pathname === "/api/tryon/status" && request.method === "GET") {
    const sessionId = browserSession(request, response);
    const runId = String(url.searchParams.get("id") || "");
    const run = verifySignedPayload(url.searchParams.get("token"), process.env.FASHN_API_KEY);
    if (!run || run.id !== runId || run.sessionId !== sessionId) { sendJson(response, 404, { error: "This try-on request is unavailable in the current browser." }); return; }
    if (Number(run.expiresAt || 0) < Date.now()) { sendJson(response, 410, { error: "This try-on took too long. Start a new look and try again." }); return; }
    try {
      const result = await getRealisticTryOnResult(runId);
      if (result.status === "processing") { sendJson(response, 200, result); return; }
      if (result.status === "failed") { sendJson(response, 502, { error: result.error }); return; }
      sendJson(response, 200, result);
    } catch (error) { sendJson(response, 502, { error: error.message || "The try-on status could not be checked." }); }
    return;
  }
  if (url.pathname === "/api/feeds/status" && request.method === "GET") {
    const sessionId = browserSession(request, response);
    const configs = getBrandFeedConfigs();
    const tokens = await readPinterestTokens(sessionId);
    sendJson(response, 200, { available: true, pinterest: { configured: pinterestConfigured(), connected: Boolean(tokens), redirectUri: pinterestRedirectUri(request) }, brands: { configured: configs.length, names: configs.map(feed => feed.brand) }, tryOn: { configured: fashnConfigured(), provider: "FASHN Agent" } });
    return;
  }
  if (url.pathname === "/api/pinterest/connect" && request.method === "GET") {
    const sessionId = browserSession(request, response);
    if (!pinterestConfigured()) { sendJson(response, 503, { error: "Add the approved Pinterest app ID and secret to .env, then restart FITOUT." }); return; }
    const state = signPayload({ sessionId, nonce: crypto.randomBytes(24).toString("hex"), expiresAt: Date.now() + 10 * 60 * 1000 }, process.env.PINTEREST_APP_SECRET);
    const authorization = new URL("https://www.pinterest.com/oauth/");
    authorization.searchParams.set("client_id", process.env.PINTEREST_APP_ID);
    authorization.searchParams.set("redirect_uri", pinterestRedirectUri(request));
    authorization.searchParams.set("response_type", "code");
    authorization.searchParams.set("scope", "boards:read,pins:read");
    authorization.searchParams.set("state", state);
    response.writeHead(302, { Location: authorization.href, "Cache-Control": "no-store" }); response.end();
    return;
  }
  if (url.pathname === "/api/pinterest/callback" && request.method === "GET") {
    const sessionId = browserSession(request, response);
    if (url.searchParams.get("error")) { response.writeHead(302, { Location: "/?pinterest=denied", "Cache-Control": "no-store" }); response.end(); return; }
    const state = url.searchParams.get("state") || "";
    const pending = verifySignedPayload(state, process.env.PINTEREST_APP_SECRET);
    if (!pending || pending.expiresAt < Date.now() || pending.sessionId !== sessionId || !url.searchParams.get("code")) { sendHtml(response, 400, "Pinterest connection expired", "Return to FITOUT and try connecting again. The authorization request must finish in the same browser."); return; }
    try {
      const tokens = await pinterestTokenRequest({ grant_type: "authorization_code", code: url.searchParams.get("code"), redirect_uri: pinterestRedirectUri(request) });
      await writePinterestTokens(sessionId, { ...tokens, received_at: Date.now(), expires_at: Date.now() + Number(tokens.expires_in || 0) * 1000 });
      response.writeHead(302, { Location: "/?pinterest=connected", "Cache-Control": "no-store" }); response.end();
    } catch (error) { sendHtml(response, 502, "Pinterest could not connect", error.message); }
    return;
  }
  if (url.pathname === "/api/pinterest/pins" && request.method === "GET") {
    const sessionId = browserSession(request, response);
    try { sendJson(response, 200, { items: await getPinterestPins(sessionId) }); }
    catch (error) { sendJson(response, /Connect a Pinterest|setup is required/.test(error.message) ? 409 : 502, { error: error.message }); }
    return;
  }
  if (url.pathname === "/api/pinterest/disconnect" && request.method === "POST") {
    await clearPinterestTokens(browserSession(request, response)); sendJson(response, 200, { disconnected: true }); return;
  }
  if (url.pathname === "/api/brands/products" && request.method === "GET") {
    const result = await getBrandProducts(url.searchParams.get("refresh") === "1");
    sendJson(response, 200, { items: result.products, feeds: result.feeds });
    return;
  }
  if (url.pathname.startsWith("/api/")) { sendJson(response, 404, { error: "API route not found." }); return; }
  return false;
}

const server = http.createServer(async (request, response) => {
  let url;
  try { url = new URL(request.url, appOrigin); }
  catch { response.writeHead(400); response.end("Bad request"); return; }

  if (url.pathname.startsWith("/api/")) {
    try {
      const handled = await handleApi(request, response, url);
      if (handled === false && !response.writableEnded) sendJson(response, 404, { error: "API route not found." });
    } catch { if (!response.writableEnded) sendJson(response, 502, { error: "The connected feed is temporarily unavailable." }); }
    return;
  }
  if (!new Set(["GET", "HEAD"]).has(request.method)) {
    response.writeHead(405, { "Content-Type": "text/plain; charset=utf-8", Allow: "GET, HEAD" }); response.end("Method not allowed"); return;
  }

  let pathname;
  try { pathname = decodeURIComponent(url.pathname); }
  catch { response.writeHead(400); response.end("Bad request"); return; }
  if (pathname === "/") pathname = "/index.html";
  if (!publicFiles.has(pathname)) { response.writeHead(404); response.end("Not found"); return; }
  const filePath = path.resolve(root, `.${pathname}`);
  if (filePath !== root && !filePath.startsWith(`${root}${path.sep}`)) { response.writeHead(403); response.end("Forbidden"); return; }

  fs.stat(filePath, (statError, stats) => {
    if (statError || !stats.isFile()) { response.writeHead(404, { "Content-Type": "text/plain; charset=utf-8" }); response.end("Not found"); return; }
    const headers = {
      "Content-Type": mimeTypes[path.extname(filePath)] || "application/octet-stream",
      "Content-Length": stats.size,
      "X-Content-Type-Options": "nosniff",
      "Cache-Control": path.basename(filePath) === "index.html" ? "no-cache" : "public, max-age=300"
    };
    response.writeHead(200, headers);
    if (request.method === "HEAD") return response.end();
    fs.createReadStream(filePath).pipe(response);
  });
});

server.listen(port, host, () => {
  console.log(`FITOUT is running at http://${host}:${port}`);
  if (!pinterestConfigured()) console.log("Pinterest: waiting for an approved app ID and secret in .env");
  if (!getBrandFeedConfigs().length) console.log("Brand feeds: waiting for approved feed URLs in FITOUT_BRAND_FEEDS");
  if (!fashnConfigured()) console.log("Realistic try-on: waiting for FASHN_API_KEY in the server environment");
});

