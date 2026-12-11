(() => {
  "use strict";

  const STORE_KEY = "fitout-personal-style-v1";
  const CATEGORIES = ["Tops", "Bottoms", "Dresses", "Outerwear", "Shoes", "Accessories", "Bags", "Underwear", "Socks & hosiery", "Other"];
  const CATEGORY_TYPES = {
    Tops: ["T-shirt", "Shirt", "Blouse", "Polo", "Tank top", "Crop top", "Sweater", "Hoodie", "Knitwear", "Tunic", "Undershirt", "Traditional top", "Other top"],
    Bottoms: ["Pants / trousers", "Jeans", "Shorts", "Skirt", "Leggings", "Joggers", "Cargo pants", "Chinos", "Palazzo / wide-leg pants", "Traditional bottoms", "Other bottom"],
    Dresses: ["Dress", "Jumpsuit", "Romper", "Matching set", "Abaya", "Kaftan", "Traditional outfit", "Other one-piece"],
    Outerwear: ["Jacket", "Denim jacket", "Puffer jacket", "Coat", "Trench coat", "Blazer", "Cardigan", "Vest / waistcoat", "Raincoat", "Hoodie layer", "Other layer"],
    Shoes: ["Sneakers", "Boots", "Heels", "Flats", "Sandals", "Loafers", "Formal shoes", "Slippers", "Other shoes"],
    Accessories: ["Earrings", "Necklace", "Tie", "Bow tie", "Cufflinks", "Tie clip", "Pocket square", "Scarf", "Headwrap", "Cap", "Hat", "Waist beads", "Wrist watch", "Bangles", "Bracelet", "Anklet", "Brooch", "Belt", "Eyeglasses", "Sunglasses", "Ring", "Hair accessories", "Gloves", "Handkerchief", "Suspenders", "Other accessory"],
    Bags: ["Backpack", "Handbag", "Crossbody bag", "Tote bag", "Clutch", "Wallet / card holder", "Travel bag", "Other bag"],
    Underwear: ["Bra", "Sports bra", "Bralette", "Boxers", "Briefs", "Shapewear", "Thermal base layer", "Other underwear"],
    "Socks & hosiery": ["Socks", "Ankle socks", "Dress socks", "Tights", "Stockings", "Leg warmers", "Other hosiery"],
    Other: ["Swimwear", "Sleepwear", "Uniform", "Costume", "Other fashion piece"]
  };
  const ITEM_AUDIENCES = ["Everyone", "Men", "Women", "Kids"];
  const STYLE_CATEGORIES = ["Casual", "Streetwear", "Smart casual", "Formal", "Business / corporate", "Sporty / athleisure", "Minimalist", "Preppy", "Vintage", "Traditional", "Modest", "Bohemian"];
  const OCCASIONS = ["Everyday", "Work", "Wedding", "Party", "Church", "Date night", "Casual outing", "Travel", "Beach", "School", "Business meeting", "Graduation", "Sports", "Custom"];
  const CATEGORY_KEY = { Tops: "tops", Bottoms: "bottoms", Dresses: "dresses", Outerwear: "outerwear", Shoes: "shoes", Accessories: "accessories", Bags: "bags", Underwear: "underwear", "Socks & hosiery": "hosiery", Other: "other" };
  const ICONS = {
    home: '<path d="m3 10 9-7 9 7v10a1 1 0 0 1-1 1h-5v-6h-6v6H4a1 1 0 0 1-1-1V10Z"/><path d="m2 10 10-8 10 8"/>',
    wardrobe: '<path d="M4 20h16M5 20V7l7-4 7 4v13M9 10h.01M15 10h.01M12 3v17"/>',
    sparkles: '<path d="m12 3 1.9 5.8L20 11l-6.1 2.2L12 19l-1.9-5.8L4 11l6.1-2.2L12 3Z"/><path d="m19 14 1.1 3.1L23 18l-2.9 1.1L19 22l-1.1-2.9L15 18l2.9-.9L19 14Z"/>',
    tryon: '<path d="M8 4H5a2 2 0 0 0-2 2v3M16 4h3a2 2 0 0 1 2 2v3M8 20H5a2 2 0 0 1-2-2v-3M16 20h3a2 2 0 0 0 2-2v-3"/><circle cx="12" cy="9" r="3"/><path d="M6.5 19c.7-2.3 2.7-3.5 5.5-3.5s4.8 1.2 5.5 3.5"/>',
    compass: '<circle cx="12" cy="12" r="9"/><path d="m15.5 8.5-2 5-5 2 2-5 5-2Z"/>',
    calendar: '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M16 3v4M8 3v4M3 10h18M8 14h.01M12 14h.01M16 14h.01M8 17h.01M12 17h.01"/>',
    heart: '<path d="M20.8 8.8c0 5.2-8.8 10.3-8.8 10.3S3.2 14 3.2 8.8A4.3 4.3 0 0 1 12 6.7a4.3 4.3 0 0 1 8.8 2.1Z"/>',
    user: '<circle cx="12" cy="8" r="4"/><path d="M4 21c.5-4.1 3.2-6.2 8-6.2s7.5 2.1 8 6.2"/>',
    more: '<circle cx="5" cy="12" r="1"/><circle cx="12" cy="12" r="1"/><circle cx="19" cy="12" r="1"/>',
    search: '<circle cx="10.8" cy="10.8" r="6.8"/><path d="m16 16 4.5 4.5"/>',
    cloud: '<path d="M6.2 18h11a4.1 4.1 0 0 0 .2-8.2A6.3 6.3 0 0 0 5 9.2 4.4 4.4 0 0 0 6.2 18Z"/>',
    bell: '<path d="M18 9a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9ZM10 21h4"/>',
    menu: '<path d="M4 7h16M4 12h16M4 17h16"/>',
    arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>',
    plus: '<path d="M12 5v14M5 12h14"/>',
    upload: '<path d="M12 16V4m0 0L7.5 8.5M12 4l4.5 4.5"/><path d="M5 14v5a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-5"/>',
    hanger: '<path d="M12 5a2 2 0 1 0-2-2M12 5l-1 2.5L3 13v2h18v-2l-8-5.5L12 5ZM5 18v2h14v-2"/>',
    check: '<path d="m5 12 4 4L19 6"/>',
    close: '<path d="m6 6 12 12M18 6 6 18"/>',
    sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4m11.4 11.4 1.4 1.4M2 12h2m16 0h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',
    rain: '<path d="M6 14h11a4 4 0 0 0 .3-8A6 6 0 0 0 6 6a4 4 0 0 0 0 8Z"/><path d="m8 17-1 3m6-3-1 3m6-3-1 3"/>',
    wind: '<path d="M3 8h12a3 3 0 1 0-3-3M2 12h17a3 3 0 1 1-3 3M4 16h8a2 2 0 1 1-2 2"/>',
    droplet: '<path d="M12 22a7 7 0 0 0 7-7c0-4-7-13-7-13S5 11 5 15a7 7 0 0 0 7 7Z"/>',
    clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
    suncloud: '<path d="M12 3V1m0 5V4m7.8 1.2 1.4-1.4M4.8 5.2 3.4 3.8M2 10h2m14 0h1"/><path d="M7 20h10a4 4 0 0 0 0-8h-.5A6 6 0 0 0 5 13a3.5 3.5 0 0 0 2 7Z"/>',
    filter: '<path d="M4 6h16M7 12h10m-7 6h4"/>',
    trash: '<path d="M4 7h16M10 11v6m4-6v6M6 7l1 14h10l1-14M9 7V4h6v3"/>',
    edit: '<path d="m4 16.5-.8 4.3 4.3-.8L19 8.5 15.5 5 4 16.5Z"/><path d="m13.7 6.8 3.5 3.5"/>',
    lock: '<rect x="4" y="10" width="16" height="11" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3m-4 5v2"/>',
    download: '<path d="M12 3v12m0 0 4.5-4.5M12 15l-4.5-4.5"/><path d="M5 17v3h14v-3"/>',
    camera: '<path d="M14 5h-4l-2 2H5a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2-2Z"/><circle cx="12" cy="13" r="3.2"/>',
    share: '<circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="m8.7 10.6 6.6-4.2M8.7 13.4l6.6 4.2"/>',
    location: '<path d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.5"/>',
    suitcase: '<rect x="3" y="7" width="18" height="14" rx="2"/><path d="M8 7V4h8v3M3 12h18M9 11v2m6-2v2"/>',
    sparkleSmall: '<path d="m12 3 1.7 5.3L19 10l-5.3 1.7L12 17l-1.7-5.3L5 10l5.3-1.7L12 3Z"/>',
    leaf: '<path d="M20 4c-8 0-14 2.8-14 9a6 6 0 0 0 6 6c6.2 0 8-6 8-15Z"/><path d="M4 21c2.5-6 6-9 11-12"/>',
    cloudSun: '<path d="M12 3V1m7.8 4.2 1.4-1.4M4.8 5.2 3.4 3.8M2 10h2"/><path d="M7 20h10a4 4 0 0 0 0-8h-.5A6 6 0 0 0 5 13a3.5 3.5 0 0 0 2 7Z"/>',
    grid: '<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/>',
    bookmark: '<path d="M6 4a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v17l-6-4-6 4V4Z"/>',
    external: '<path d="M14 4h6v6m0-6-9 9"/><path d="M18 13v6a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h6"/>',
    sliders: '<path d="M4 7h9m4 0h3M4 17h3m4 0h9"/><circle cx="15" cy="7" r="2"/><circle cx="9" cy="17" r="2"/>',
    shield: '<path d="M12 3 4 6v6c0 5 3.2 8.4 8 10 4.8-1.6 8-5 8-10V6l-8-3Z"/><path d="m9 12 2 2 4-4"/>',
    refresh: '<path d="M20 7v5h-5M4 17v-5h5"/><path d="M5.7 9A7 7 0 0 1 18 6l2 2M4 16l2 2a7 7 0 0 0 12.3-3"/>',
    arrowLeft: '<path d="M19 12H5m6 6-6-6 6-6"/>',
    category: '<path d="m12 3 9 5-9 5-9-5 9-5Z"/><path d="m3 12 9 5 9-5M3 16l9 5 9-5"/>',
    info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v5m0-8h.01"/>',
    sparkleLine: '<path d="m12 2 1.8 6.2L20 10l-6.2 1.8L12 18l-1.8-6.2L4 10l6.2-1.8L12 2Z"/><path d="m19 15 1 2.5 2.5 1-2.5 1L19 22l-1-2.5-2.5-1 2.5-1L19 15Z"/>',
    shoe: '<path d="M4 17h16a1 1 0 0 1 1 1v2H3v-2a1 1 0 0 1 1-1Z"/><path d="m5 17 2-8c.4-1.5 1.4-2 2.4-1.2l4.3 3.2c1 .8 2.2 1.2 3.5 1.4l1.8.3c.9.2 1.5 1 1.5 1.9V17"/><path d="M9 10.5 12 13"/>',
    ruler: '<path d="m3 16 13-13 5 5L8 21l-5-5Z"/><path d="m12 7 2 2m-5 1 2 2m-5 1 2 2m-5 1 2 2"/>'
  };

  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
  const icon = (name, extraClass = "") => `<svg class="${extraClass}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONS[name] || ICONS.sparkles}</svg>`;
  const uid = () => (globalThis.crypto?.randomUUID?.() || `fit-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`);
  const escapeHTML = (value = "") => String(value).replace(/[&<>"']/g, char => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[char]);
  const safeURL = value => /^data:image\/(png|jpe?g|webp);base64,/i.test(value || "") ? value : "";
  const safeProductURL = value => { try { const url = new URL(String(value || "")); return ["http:", "https:"].includes(url.protocol) ? url.href : ""; } catch { return ""; } };
  const defaultState = () => ({
    version: 1,
    items: [],
    outfits: [],
    plans: [],
    calendarHolidayCache: {},
    calendarCountryOptions: [],
    savedTrends: [],
    wishlist: [],
    wishlistReminders: [],
    dailySuggestions: [],
    weather: null,
    settings: { name: "", style: "Relaxed polish", colors: "Neutrals, earth tones", location: "", country: "", eventCountry: "", eventReminderLog: [], wearerAudience: "Everyone", temperatureUnit: "C", privacyNoticeSeen: false, avatar: "", preferredStyles: [], customStyles: [], sizes: { unit: "cm", shoeSystem: "", top: "", bottom: "", dress: "", bra: "", shoe: "", eyewear: "", belt: "", ring: "", wristCm: "", headCm: "", waistCm: "", inseamCm: "", neckCm: "" } }
  });
  let state = loadState();
  let view = "home";
  let wardrobeFilter = "All";
  let wardrobeTypeFilter = "";
  let wardrobeSort = "recent";
  let exploreFilter = "For you";
  let wardrobeSearch = "";
  let currentMatch = null;
  let matchCycle = 0;
  let selectedSelfie = "";
  let tryOnResultUrl = "";
  let tryOnResultCredits = 0;
  let tryOnIsGenerating = false;
  let selectedTryOnItems = new Set();
  let selectedTryOnCategory = "All";
  let selectedTryOnType = "";
  let selectedTryOnShelf = "wardrobe";
  let selectedBuilderIds = new Set();
  let selectedBuilderCategory = "All";
  let selectedBuilderType = "";
  let qrCameraStream = null;
  let qrScanFrame = null;
  let qrLastFrameTime = 0;
  let pendingFiles = [];
  let pendingPreviews = [];
  let editingItemId = null;
  const localDateKey = date => `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`;
  let selectedPlannerDate = localDateKey(new Date());
  let plannerMonth = new Date(new Date().getFullYear(), new Date().getMonth(), 1);
  let toastTimer;
  let installPrompt = null;
  let wardrobeRackIndex = 0;
  let wardrobeRackFrame = null;
  let wardrobeRackLastPosition = null;
  let wardrobeRackLoopWidth = 0;
  let wardrobeRackSeek = null;
  let wardrobeRackPlaying = true;
  let feedIntegrationStatus = { checked: false, available: false, pinterest: { configured: false, connected: false }, brands: { configured: 0, names: [] }, tryOn: { configured: false, provider: "FASHN Agent" } };
  let pinterestFeedItems = [];
  let brandFeedItems = [];
  let brandFeedStatuses = [];
  let feedLoadErrors = { pinterest: "", brands: "" };
  let feedLoadBusy = false;

  function loadState() {
    try {
      const saved = JSON.parse(localStorage.getItem(STORE_KEY) || "null");
      if (!saved || saved.version !== 1) return defaultState();
      const base = defaultState();
      const settings = { ...base.settings, ...(saved.settings || {}), sizes: { ...base.settings.sizes, ...(saved.settings?.sizes && typeof saved.settings.sizes === "object" ? saved.settings.sizes : {}) } };
      settings.avatar = safeURL(saved.settings?.avatar);
      settings.preferredStyles = Array.isArray(saved.settings?.preferredStyles) ? [...new Set(saved.settings.preferredStyles.filter(value => STYLE_CATEGORIES.includes(value)))] : [];
      settings.customStyles = Array.isArray(saved.settings?.customStyles) ? [...new Set(saved.settings.customStyles.filter(value => typeof value === "string").map(value => value.trim()).filter(Boolean))].slice(0, 12) : [];
      settings.eventCountry = typeof saved.settings?.eventCountry === "string" ? saved.settings.eventCountry : "";
      settings.wearerAudience = ITEM_AUDIENCES.includes(saved.settings?.wearerAudience) ? saved.settings.wearerAudience : "Everyone";
      settings.eventReminderLog = Array.isArray(saved.settings?.eventReminderLog) ? saved.settings.eventReminderLog.filter(value => typeof value === "string").slice(-100) : [];
      if (settings.name === "Alex Morgan") settings.name = "";
      const items = Array.isArray(saved.items) ? saved.items.map(item => {
        const category = CATEGORIES.includes(item.category) ? item.category : "Other";
        const type = typeof item.type === "string" ? item.type.trim().slice(0, 40) : "";
        return { ...item, category, type, audience: ITEM_AUDIENCES.includes(item.audience) ? item.audience : "Everyone" };
      }) : [];
      const wishlist = Array.isArray(saved.wishlist) ? saved.wishlist.filter(item => item && typeof item === "object").slice(0, 300).map(item => ({
        ...item,
        id: String(item.id || uid()),
        name: String(item.name || "Wishlist item").trim().slice(0, 80),
        brand: String(item.brand || "").trim().slice(0, 60),
        category: CATEGORIES.includes(item.category) ? item.category : "Other",
        type: String(item.type || "").trim().slice(0, 40),
        color: String(item.color || "").trim().slice(0, 40),
        size: String(item.size || "").trim().slice(0, 32),
        price: String(item.price || "").trim().slice(0, 32),
        productUrl: safeProductURL(item.productUrl),
        image: safeURL(item.image),
        purchaseDate: /^\d{4}-\d{2}-\d{2}$/.test(item.purchaseDate || "") ? item.purchaseDate : "",
        reminderEnabled: Boolean(item.reminderEnabled),
        remindedFor: /^\d{4}-\d{2}-\d{2}$/.test(item.remindedFor || "") ? item.remindedFor : "",
        notes: String(item.notes || "").trim().slice(0, 500),
        createdAt: Number(item.createdAt) || Date.now()
      })) : [];
      const wishlistReminders = Array.isArray(saved.wishlistReminders) ? saved.wishlistReminders.filter(item => item && typeof item === "object").slice(0, 30).map(item => ({
        id: String(item.id || uid()),
        wishlistId: String(item.wishlistId || ""),
        name: String(item.name || "Wishlist item").slice(0, 80),
        purchaseDate: /^\d{4}-\d{2}-\d{2}$/.test(item.purchaseDate || "") ? item.purchaseDate : "",
        createdAt: Number(item.createdAt) || Date.now(),
        read: Boolean(item.read)
      })) : [];
      const calendarCountryOptions = Array.isArray(saved.calendarCountryOptions) ? saved.calendarCountryOptions.filter(country => country && typeof country.name === "string" && /^[A-Z]{2}$/.test(country.code || "") && ["north", "south", "tropical", "global"].includes(country.hemisphere)).slice(0, 300) : [];
      return { ...base, ...saved, settings, calendarHolidayCache: saved.calendarHolidayCache && typeof saved.calendarHolidayCache === "object" ? saved.calendarHolidayCache : {}, calendarCountryOptions, items, outfits: Array.isArray(saved.outfits) ? saved.outfits : [], plans: Array.isArray(saved.plans) ? saved.plans : [], savedTrends: Array.isArray(saved.savedTrends) ? saved.savedTrends : [], wishlist, wishlistReminders, dailySuggestions: Array.isArray(saved.dailySuggestions) ? saved.dailySuggestions : [] };
    } catch {
      return defaultState();
    }
  }

  function persist(silent = true) {
    try {
      localStorage.setItem(STORE_KEY, JSON.stringify(state));
      return true;
    } catch (error) {
      if (!silent) showToast("Your browser storage is full. Remove a few large photos and try again.");
      return false;
    }
  }

  const titleCase = value => String(value || "").replace(/\b\w/g, letter => letter.toUpperCase());
  const categoryNames = () => ["All", ...CATEGORIES];
  const itemById = id => state.items.find(item => item.id === id);
  const monthLabel = date => date.toLocaleDateString(undefined, { month: "long", year: "numeric" });
  const longToday = () => new Intl.DateTimeFormat(undefined, { weekday: "long", month: "long", day: "numeric" }).format(new Date());
  const shortDate = value => {
    if (!value) return "";
    const date = new Date(`${value}T12:00:00`);
    return new Intl.DateTimeFormat(undefined, { weekday: "short", month: "short", day: "numeric" }).format(date);
  };
  const isToday = value => value === localDateKey(new Date());
  const initials = name => (String(name || "A").trim().split(/\s+/).map(bit => bit[0]).slice(0, 2).join("") || "A").toUpperCase();
  const formatWeatherTemp = number => `${Math.round(Number(number))}°${state.settings.temperatureUnit || "C"}`;
  const photoOf = item => safeURL(item?.image);
  const tryOnPhotoOf = item => {
    const image = photoOf(item);
    return /^data:image\/(?:jpeg|png|webp);base64,/i.test(image) ? image : "";
  };
  const occasionOptions = OCCASIONS.map(occasion => `<option value="${escapeHTML(occasion)}">${escapeHTML(occasion)}</option>`).join("");
  const categoryOptions = CATEGORIES.map(category => `<option value="${escapeHTML(category)}">${escapeHTML(category)}</option>`).join("");
  const categoryOptionsFor = selected => CATEGORIES.map(category => `<option value="${escapeHTML(category)}" ${category === selected ? "selected" : ""}>${escapeHTML(category)}</option>`).join("");
  const categoryTypeOptions = (category, selected = "") => `<option value="" ${selected ? "" : "selected"}>Choose type (optional)</option>${(CATEGORY_TYPES[category] || []).map(type => `<option value="${escapeHTML(type)}" ${selected === type ? "selected" : ""}>${escapeHTML(type)}</option>`).join("")}`;

  function renderTypeFilter(id, items, selected) {
    const types = [...new Set(items.map(item => item.type).filter(Boolean))].sort((a, b) => a.localeCompare(b));
    if (!types.length) return "";
    return `<label class="category-type-filter"><span>PIECE TYPE</span><select id="${escapeHTML(id)}" aria-label="Filter by piece type"><option value="">All types</option>${types.map(type => `<option value="${escapeHTML(type)}" ${selected === type ? "selected" : ""}>${escapeHTML(type)}</option>`).join("")}</select></label>`;
  }

  function colorHex(color) {
    const value = String(color || "").toLowerCase();
    const palette = { black: "#363630", white: "#fffefa", ivory: "#f0ebdd", cream: "#eee5d2", beige: "#cfbea0", tan: "#b08a62", brown: "#795b48", navy: "#343b54", blue: "#6485ad", denim: "#6b86a6", green: "#758263", olive: "#808260", red: "#a85850", burgundy: "#753f4a", pink: "#d29a9b", yellow: "#d8bd64", orange: "#c77a52", purple: "#82718e", grey: "#999a96", gray: "#999a96", silver: "#b8b9b5", gold: "#b49a61" };
    return palette[value] || "#c7bdab";
  }

  function categoryIcon(category) {
    const name = String(category || "").toLowerCase();
    if (name === "shoes" || name.includes("shoe")) return "shoe";
    if (name === "bags") return "suitcase";
    if (["accessories", "underwear"].includes(name)) return "sparkles";
    if (name.includes("hosiery")) return "shoe";
    if (name === "outerwear") return "hanger";
    if (name === "dresses") return "hanger";
    if (name === "bottoms") return "category";
    return "hanger";
  }

  function setView(nextView) {
    if (!nextView) return;
    view = nextView;
    currentMatch = nextView === "stylist" ? currentMatch : currentMatch;
    render();
    closeSidebar();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function syncChrome() {
    const labels = { home: "Home", wardrobe: "My wardrobe", stylist: "AI stylist", tryon: "Virtual try-on", explore: "Explore", planner: "Outfit planner", saved: "Saved & wishlist", profile: "My profile" };
    const crumb = $("#crumb-current");
    if (crumb) crumb.textContent = labels[view] || "Home";
    $$(".nav-link").forEach(button => button.classList.toggle("is-active", button.dataset.view === view));
    $$(".mobile-nav [data-view]").forEach(button => button.classList.toggle("is-active", button.dataset.view === view));
    const count = $("#wardrobe-count");
    if (count) count.textContent = String(state.items.length);
    const userName = String(state.settings.name || "").trim();
    const sideName = $("#sidebar-name");
    if (sideName) sideName.textContent = userName || "Your style space";
    const avatar = safeURL(state.settings.avatar);
    [$("#sidebar-avatar"), $("#top-avatar")].forEach(node => {
      if (!node) return;
      node.classList.toggle("has-photo", Boolean(avatar));
      node.innerHTML = avatar ? `<img src="${escapeHTML(avatar)}" alt="">` : escapeHTML(initials(userName || "FITOUT"));
    });
    const profileAvatar = $(".profile-large-avatar");
    if (profileAvatar) profileAvatar.innerHTML = avatar ? `<img src="${escapeHTML(avatar)}" alt="">` : escapeHTML(initials(userName || "FITOUT"));
    const photoLabel = $("#profile-photo-label");
    if (photoLabel) photoLabel.innerHTML = `${icon("upload")} ${avatar ? "Change profile photo" : "Add profile photo"}`;
    const removePhotoButton = $("#remove-profile-photo");
    if (removePhotoButton) removePhotoButton.hidden = !avatar;
    const eventReminderCount = upcomingSpecialEventReminders().length;
    const purchaseReminderCount = (state.wishlistReminders || []).filter(reminder => !reminder.read).length;
    const notificationCount = eventReminderCount + purchaseReminderCount;
    const notificationButton = $("#notification-button");
    const notificationDot = $("#notification-button i");
    if (notificationDot) notificationDot.hidden = !notificationCount;
    if (notificationButton) notificationButton.setAttribute("aria-label", notificationCount ? `Notifications · ${notificationCount} style and purchase reminders` : "Notifications");
    syncFeedIntegrationProfile();
  }

  function syncFeedIntegrationProfile() {
    const profileRoot = $("#view-root");
    const feedEntry = profileRoot ? $$(".mini-plan", profileRoot).find(entry => $(".mini-plan-copy strong", entry)?.textContent === "Pinterest and brand feeds") : null;
    if (!feedEntry) return;
    const summary = $(".mini-plan-copy small", feedEntry);
    const chip = $(".chip", feedEntry);
    const names = feedIntegrationStatus.brands?.names || [];
    const connected = feedIntegrationStatus.checked && feedIntegrationStatus.available && feedIntegrationStatus.pinterest?.connected;
    if (summary) summary.textContent = !feedIntegrationStatus.checked ? "Checking feed connections…" : !feedIntegrationStatus.available ? "Start FITOUT with its local server to connect feeds" : `${connected ? "Pinterest connected" : feedIntegrationStatus.pinterest?.configured ? "Pinterest ready to connect" : "Pinterest app setup needed"} · ${names.length} brand feed${names.length === 1 ? "" : "s"}`;
    if (chip) { chip.textContent = !feedIntegrationStatus.checked ? "Checking" : connected ? "Connected" : "Needs setup"; chip.classList.toggle("chip-olive", Boolean(connected)); chip.classList.toggle("chip-gold", !connected); }
  }

  function render() {
    syncChrome();
    const root = $("#view-root");
    if (!root) return;
    const pages = { home: renderHome, wardrobe: renderWardrobe, stylist: renderStylist, tryon: renderTryOn, explore: renderExplore, planner: renderPlanner, saved: renderSaved, profile: renderProfile };
    root.innerHTML = (pages[view] || renderHome)();
    syncFeedIntegrationProfile();
    enhanceIcons(root);
    syncWardrobeRackMotion();
    if (view === "home") updateDateText();
  }

  function enhanceIcons(root = document) {
    $$('[data-icon]', root).forEach(node => {
      const name = node.dataset.icon;
      if (!node.querySelector("svg")) node.innerHTML = icon(name);
    });
  }

  function showToast(message) {
    const region = $("#toast-region");
    if (!region) return;
    region.innerHTML = `<div class="toast">${icon("check")}<span>${escapeHTML(message)}</span></div>`;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => { region.innerHTML = ""; }, 3200);
  }

  function showModal(title, description, body, footer = "") {
    const layer = $("#modal-layer");
    layer.innerHTML = `<section class="modal" role="dialog" aria-modal="true" aria-labelledby="modal-title"><header class="modal-header"><div><h2 id="modal-title">${escapeHTML(title)}</h2><p>${escapeHTML(description)}</p></div><button class="modal-close" data-action="close-modal" aria-label="Close">${icon("close")}</button></header><div class="modal-body">${body}${footer ? `<footer class="modal-footer">${footer}</footer>` : ""}</div></section>`;
    layer.hidden = false;
    document.body.style.overflow = "hidden";
    const first = $("input:not([type=file]),select,button", layer);
    setTimeout(() => first?.focus(), 50);
  }

  function closeModal() {
    stopQrScanner();
    const layer = $("#modal-layer");
    if (!layer.hidden) {
      clearPendingPreviews();
      layer.hidden = true;
      layer.innerHTML = "";
      document.body.style.overflow = "";
    }
  }

  function dateMarkup() {
    return `<span class="home-date">${icon("calendar")}<span>${escapeHTML(longToday())}</span></span>`;
  }

  function updateDateText() {
    const node = $("[data-today]");
    if (node) node.textContent = longToday();
  }

  function weatherDescription(code) {
    const n = Number(code);
    if (n === 0) return "Clear sky";
    if ([1, 2].includes(n)) return "Partly cloudy";
    if (n === 3) return "Overcast";
    if ([45, 48].includes(n)) return "Foggy";
    if ([51, 53, 55, 56, 57].includes(n)) return "Light drizzle";
    if ([61, 63, 65, 66, 67, 80, 81, 82].includes(n)) return "Rain showers";
    if ([71, 73, 75, 77, 85, 86].includes(n)) return "Snowfall";
    if ([95, 96, 99].includes(n)) return "Thunderstorms";
    return "Local conditions";
  }

  function weatherIconName(code) {
    const n = Number(code);
    if ([0].includes(n)) return "sun";
    if ([1, 2, 3, 45, 48].includes(n)) return "suncloud";
    if ([51, 53, 55, 56, 57, 61, 63, 65, 66, 67, 80, 81, 82, 95, 96, 99].includes(n)) return "rain";
    return "cloud";
  }

  function weatherCard() {
    const w = state.weather;
    if (!w) return `<article class="weather-card card"><div class="weather-card-top"><span class="weather-icon">${icon("cloud")}</span><button class="weather-action" data-action="set-weather" aria-label="Choose a location">${icon("edit")}</button></div><h3>Your weather edit</h3><p class="weather-location">Add a city to dress for the day</p><p class="weather-empty-copy">FITOUT will use the forecast to help you find a comfortable combination.</p><button class="button set-location" data-action="set-weather">${icon("location")} Set your location</button></article>`;
    const temp = state.settings.temperatureUnit === "F" ? Number(w.temp) * 9 / 5 + 32 : w.temp;
    const feels = state.settings.temperatureUnit === "F" ? Number(w.feelsLike) * 9 / 5 + 32 : w.feelsLike;
    return `<article class="weather-card card"><div class="weather-card-top"><span class="weather-icon">${icon(weatherIconName(w.code))}</span><button class="weather-action" data-action="set-weather" aria-label="Change weather location">${icon("edit")}</button></div><h3>${escapeHTML(w.place || "Your forecast")}</h3><p class="weather-location">Live forecast · Open-Meteo</p><div class="weather-temp-row"><span class="weather-temp">${formatWeatherTemp(temp)}</span><span class="weather-condition"><strong>${escapeHTML(weatherDescription(w.code))}</strong><span>Feels like ${formatWeatherTemp(feels)}</span></span></div><div class="weather-facts"><span class="weather-fact">${icon("rain")} Rain ${Math.round(Number(w.rainChance || 0))}%</span><span class="weather-fact">${icon("droplet")} Humidity ${Math.round(Number(w.humidity || 0))}%</span></div></article>`;
  }

  function homeWardrobe() {
    const profileItems = state.items.filter(itemIsForCurrentWearer);
    if (!profileItems.length) return `<section class="card card-pad"><div class="section-title-row"><div><p class="eyebrow">START WITH YOUR CLOSET</p><h2>Your wardrobe, your way</h2></div><span class="chip chip-gold">${icon("sparkles")} MADE PERSONAL</span></div><div class="wardrobe-start"><div class="wardrobe-start-illustration">${icon("hanger")}</div><div><h3>${state.items.length ? `Add pieces for ${escapeHTML(wearerLabel().toLowerCase())}` : "Give your style a starting point"}</h3><p>${state.items.length ? "Your current profile does not have matching wardrobe pieces yet. Add a few or change who you are dressing for in Profile." : "Add a few pieces you already own. FITOUT can then find combinations for your plans, the weather and the way you like to dress."}</p><button class="button button-primary" data-action="add-item">${icon("plus")} Add a piece</button></div></div><div class="quick-actions"><button class="quick-action" data-view="wardrobe"><span class="qa-icon">${icon("grid")}</span><strong>Build your wardrobe</strong><small>Add and organise pieces</small></button><button class="quick-action" data-view="tryon"><span class="qa-icon">${icon("tryon")}</span><strong>Try a look on</strong><small>Choose your pieces</small></button><button class="quick-action" data-view="planner"><span class="qa-icon">${icon("calendar")}</span><strong>Plan an outfit</strong><small>Save what you will wear</small></button></div></section>`;
    const recent = [...profileItems].sort((a, b) => (b.createdAt || 0) - (a.createdAt || 0)).slice(0, 3);
    return `<section class="card card-pad"><div class="section-title-row"><div><p class="eyebrow">YOUR COLLECTION</p><h2>A few pieces you own</h2></div><button class="section-link" data-view="wardrobe">Open wardrobe ${icon("arrow")}</button></div><div class="wardrobe-summary"><span><strong>${profileItems.length}</strong> pieces</span><span class="summary-divider"></span><span><strong>${estimatedCombinations()}</strong> possible pairings</span></div><div class="clothes-grid" style="grid-template-columns:repeat(3,minmax(0,1fr))">${recent.map(item => wardrobeCard(item, true)).join("")}</div><div class="quick-actions"><button class="quick-action" data-action="add-item"><span class="qa-icon">${icon("plus")}</span><strong>Add a piece</strong><small>Grow your closet</small></button><button class="quick-action" data-view="stylist"><span class="qa-icon">${icon("sparkles")}</span><strong>Find a look</strong><small>Start with your own pieces</small></button><button class="quick-action" data-view="planner"><span class="qa-icon">${icon("calendar")}</span><strong>Plan an outfit</strong><small>Save your next look</small></button></div></section>`;
  }

  function estimatedCombinations() {
    const profileItems = state.items.filter(itemIsForCurrentWearer);
    const tops = profileItems.filter(item => item.category === "Tops").length;
    const bottoms = profileItems.filter(item => item.category === "Bottoms").length;
    const dresses = profileItems.filter(item => item.category === "Dresses").length;
    return Math.max(0, tops * bottoms + dresses);
  }

  function currentDailySuggestion(refresh = false) {
    const today = localDateKey(new Date());
    const previous = state.dailySuggestions.find(entry => entry.date === today);
    if (!refresh && previous && previous.ids.every(id => itemById(id) && itemIsForCurrentWearer(itemById(id)))) return previous;
    const recentKeys = state.dailySuggestions.slice(0, 7).map(entry => (entry.ids || []).slice().sort().join("|"));
    let suggestion = null;
    const offset = state.dailySuggestions.length + (refresh ? 1 : 0);
    for (let attempt = 0; attempt < 24; attempt += 1) {
      const candidate = buildOutfit("Everyday", state.settings.style || "Easy and considered", offset + attempt);
      if (!candidate) break;
      const key = candidate.ids.slice().sort().join("|");
      if (!recentKeys.includes(key) || attempt === 23) { suggestion = candidate; break; }
    }
    if (!suggestion) return null;
    state.dailySuggestions = [{ ...suggestion, date: today }, ...state.dailySuggestions.filter(entry => entry.date !== today)].slice(0, 7);
    persist();
    return state.dailySuggestions[0];
  }

  function homeDailyReasonChip(reason, index) {
    if (reason === "Weather not set yet") return `<button type="button" class="chip chip-action" data-action="set-weather">${icon("location")}${escapeHTML(reason)}</button>`;
    return `<span class="chip ${index === 0 ? "chip-olive" : ""}">${index === 0 ? icon("check") : icon("sparkleSmall")}${escapeHTML(reason)}</span>`;
  }

  function homeDailyLook() {
    if (!state.items.length) return "";
    const outfit = currentDailySuggestion();
    if (!outfit) return `<section class="card daily-look-card"><div class="daily-look-empty"><span class="stat-icon">${icon("sparkles")}</span><div><p class="eyebrow">OUTFIT OF THE DAY</p><h2>Add a dress or a top and bottom</h2><p>Once your wardrobe has a complete base outfit, your daily edit can be made from clothes you own.</p></div><button class="button button-light" data-view="wardrobe">${icon("hanger")} Open wardrobe</button></div></section>`;
    const pieces = outfit.ids.map(itemById).filter(Boolean);
    return `<section class="card daily-look-card"><div class="daily-look-layout"><div class="daily-look-copy"><p class="eyebrow">TODAY'S WARDROBE EDIT</p><h2>${escapeHTML(outfit.title)}</h2><p>${state.weather ? `A considered everyday look for ${escapeHTML(state.weather.place)}.` : "A comfortable starting point, picked from pieces you added."} ${escapeHTML(outfit.reasons.find(reason => reason.includes("°")) || "")}</p><div class="match-reasons">${outfit.reasons.slice(0, 3).map(homeDailyReasonChip).join("")}</div><div class="result-actions"><button class="button button-primary" data-action="view-daily">${icon("sparkles")} See outfit details</button><button class="button button-light" data-action="save-daily">${icon("heart")} Save look</button><button class="button button-light" data-action="refresh-daily">${icon("refresh")} Another idea</button></div></div><div class="daily-look-pieces">${pieces.slice(0, 4).map(item => `<button class="daily-piece" data-action="edit-item" data-item-id="${escapeHTML(item.id)}" aria-label="View ${escapeHTML(item.name)}">${photoOf(item) ? `<img src="${photoOf(item)}" alt="${escapeHTML(item.name)}" loading="lazy">` : `<span class="clothing-image-placeholder">${icon(categoryIcon(item.category))}</span>`}<span>${escapeHTML(item.type || item.category)}</span></button>`).join("")}</div></div></section>`;
  }

  const homeStyleLabels = [
    { name: "Levi's", href: "https://www.levi.com/US/en_US/", style: "levis" },
    { name: "LACOSTE", href: "https://www.lacoste.com/us/", style: "lacoste" },
    { name: "NIKE", href: "https://www.nike.com/w/clothing-6ymx6", style: "nike" },
    { name: "Ray-Ban", href: "https://www.ray-ban.com/usa/sunglasses/view-all", style: "rayban" },
    { name: "adidas", href: "https://www.adidas.com/us", style: "adidas" },
    { name: "UNIQLO", href: "https://www.uniqlo.com/us/en/", style: "uniqlo" },
    { name: "ZARA", href: "https://www.zara.com/us/", style: "zara" },
    { name: "CONVERSE", href: "https://www.converse.com/", style: "converse" }
  ];

  const homeBrandLooks = [
    { brand: "Levi's", title: "Denim, made your own", note: "Easy denim · everyday layers", href: "https://www.levi.com/US/en_US/", image: "https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=900&q=84", alt: "Street-style denim and layered fashion look", style: "levis" },
    { brand: "Lacoste", title: "A little court-side polish", note: "Clean classics · relaxed tailoring", href: "https://www.lacoste.com/us/", image: "https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&w=900&q=84", alt: "Editorial modern fashion look in tailored layers", style: "lacoste" },
    { brand: "Nike", title: "Move in your own rhythm", note: "Sport-inspired · all-day comfort", href: "https://www.nike.com/w/clothing-6ymx6", image: "https://images.unsplash.com/photo-1539109136881-3be0616acf4b?auto=format&fit=crop&w=900&q=84", alt: "Contemporary activewear-inspired outfit", style: "nike" },
    { brand: "Ray-Ban", title: "The sunny-day uniform", note: "Light layers · statement shades", href: "https://www.ray-ban.com/usa/sunglasses/view-all", image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=900&q=84", alt: "Sunglasses-ready fashion portrait", style: "rayban" },
    { brand: "adidas", title: "Off-duty, pulled together", note: "Sport heritage · city ease", href: "https://www.adidas.com/us", image: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=900&q=84", alt: "Casual street-style outfit inspiration", style: "adidas" },
    { brand: "UNIQLO", title: "The art of a good basic", note: "Everyday essentials · soft neutrals", href: "https://www.uniqlo.com/us/en/", image: "https://images.unsplash.com/photo-1551232864-3f0890e580d9?auto=format&fit=crop&w=900&q=84", alt: "Minimal everyday outfit with soft neutral layers", style: "uniqlo" }
  ];

  const homeMenLooks = [
    { brand: "Levi's · men", title: "Office hours, in denim", note: "Dark denim · soft tailoring", href: "https://www.levi.com/US/en_US/", image: "https://images.unsplash.com/photo-1592878849122-facb97520f9e?auto=format&fit=crop&w=900&q=84", alt: "Man in a dark coat and blue denim jeans for a polished smart-casual look", style: "levis" },
    { brand: "Nike · men", title: "The hoodie uniform", note: "A clean hoodie · easy layers", href: "https://www.nike.com/w/clothing-6ymx6", image: "https://images.unsplash.com/photo-1685328403732-64be6bb9d112?auto=format&fit=crop&w=900&q=84", alt: "Man wearing a white hoodie on a city street", style: "nike" },
    { brand: "Levi's · men", title: "Give denim some room", note: "Baggy jeans · relaxed streetwear", href: "https://www.levi.com/US/en_US/", image: "https://images.unsplash.com/photo-1774413511100-54f34b2912e5?auto=format&fit=crop&w=900&q=84", alt: "Man styling baggy jeans with a bright sweatshirt", style: "levis" },
    { brand: "ZARA · men", title: "Palazzo-inspired volume", note: "Wide-leg drape · crisp, simple layers", href: "https://www.zara.com/us/", image: "https://images.unsplash.com/photo-1778403260394-9b2444fbb369?auto=format&fit=crop&w=900&q=84", alt: "Man in a relaxed white shirt and wide-leg denim trousers", style: "zara" }
  ];

  const styleRadarCountries = ["Global", "Nigeria", "Ghana", "Kenya", "South Africa", "United Kingdom", "United States", "Canada"];
  const fallbackEventCountryOptions = [
    { name: "Global", code: "", hemisphere: "global" },
    { name: "Nigeria", code: "NG", hemisphere: "tropical" }, { name: "Ghana", code: "GH", hemisphere: "tropical" }, { name: "Kenya", code: "KE", hemisphere: "tropical" },
    { name: "South Africa", code: "ZA", hemisphere: "south" }, { name: "United Kingdom", code: "GB", hemisphere: "north" }, { name: "United States", code: "US", hemisphere: "north" }, { name: "Canada", code: "CA", hemisphere: "north" },
    { name: "India", code: "IN", hemisphere: "north" }, { name: "Saudi Arabia", code: "SA", hemisphere: "north" }, { name: "United Arab Emirates", code: "AE", hemisphere: "north" }, { name: "Australia", code: "AU", hemisphere: "south" },
    { name: "New Zealand", code: "NZ", hemisphere: "south" }, { name: "France", code: "FR", hemisphere: "north" }, { name: "Brazil", code: "BR", hemisphere: "south" }, { name: "China", code: "CN", hemisphere: "north" },
    { name: "Japan", code: "JP", hemisphere: "north" }, { name: "Mexico", code: "MX", hemisphere: "north" }, { name: "Indonesia", code: "ID", hemisphere: "tropical" }, { name: "Pakistan", code: "PK", hemisphere: "north" }, { name: "Egypt", code: "EG", hemisphere: "north" }
  ];
  let eventCountryOptions = state.calendarCountryOptions.length ? [...fallbackEventCountryOptions, ...state.calendarCountryOptions.filter(country => !fallbackEventCountryOptions.some(fallback => fallback.code === country.code))] : fallbackEventCountryOptions;
  const holidayFetches = new Set();
  const builtInEventCache = new Map();
  let eventCountryListLoading = false;
  const styleRadarLooks = [
    { country: "Nigeria", name: "Wizkid", label: "Lagos · Yoruba tailoring", title: "Agbada, cut for now", note: "Wizkid has described mixing Lagos-made traditional pieces with streetwear. Start with the flowing agbada silhouette, then keep the finish clean.", publisher: "Vogue", href: "https://www.vogue.com/article/wizkid-interview-africa-nigeria-style", image: "https://images.unsplash.com/photo-1763368161231-3d1e91e48d08?auto=format&fit=crop&w=900&q=84", photoCredit: "Emmanuel Black · Unsplash", alt: "Father and child in matching traditional Nigerian agbada by the sea; outfit inspiration, not a photo of Wizkid" },
    { country: "Nigeria", name: "Burna Boy", label: "Lagos · clean streetwear", title: "Clean layers, bold stage energy", note: "Build from crisp Nigerian-made basics, then add one bright or expressive detail inspired by Burna's designer-led show looks.", publisher: "Vogue", href: "https://www.vogue.com/slideshow/burna-boy-tour-style-photo-diary", image: "https://images.unsplash.com/photo-1639646259890-1713ef077f1b?auto=format&fit=crop&w=900&q=84", photoCredit: "Shedrack Salami · Unsplash", alt: "Nigerian male fashion model in a white shirt and dark trousers in Lagos; outfit inspiration, not Burna Boy" },
    { country: "Nigeria", name: "Tems", label: "Lagos · pattern and colour", title: "A strong shape with local colour", note: "A vivid outer layer and patterned textile make a simple base feel editorial. Borrow one bold colour and balance it with a clean silhouette.", publisher: "Pulse Nigeria", href: "https://www.pulse.ng/story/tems-style-2025112811173727139", image: "https://images.unsplash.com/photo-1787779325589-af1886853d11?auto=format&fit=crop&w=900&q=84", photoCredit: "Ben Iwara · Unsplash", alt: "Woman in a blue satin coat and patterned dress photographed in Lagos; outfit inspiration, not Tems" },
    { country: "Ghana", name: "Black Sherif", label: "Accra · night streetwear", title: "Streetwear with a personal edge", note: "Black Sherif's expressive fits make room for vintage layers and character. Start dark, then add texture, jewelry or one standout piece.", publisher: "Pulse Ghana", href: "https://www.pulse.com.gh/story/black-sherifs-unique-style-a-collaborative-affair-with-kanta-fashion-2024072413451453793", image: "https://images.unsplash.com/photo-1735117535747-aec41bf7d0e4?auto=format&fit=crop&w=900&q=84", photoCredit: "Pharaoh Fontain · Unsplash", alt: "Man wearing contemporary streetwear at night in Accra; outfit inspiration, not Black Sherif" },
    { country: "Ghana", name: "King Promise", label: "Accra · tailored layers", title: "A sharp jacket, worn easy", note: "Pair a structured jacket with a relaxed everyday base for a polished Accra street look.", publisher: "Pulse Ghana", href: "https://www.pulse.com.gh/story/how-to-dress-like-king-promise-in-5-easy-steps-2024072412391351627", image: "https://images.unsplash.com/photo-1622031093531-f4e641788763?auto=format&fit=crop&w=900&q=84", photoCredit: "Barnabas Lartey-Odoi Tetteh · Unsplash", alt: "Man wearing a tailored black jacket on an Accra sidewalk; outfit inspiration, not King Promise" },
    { country: "Kenya", name: "Bensoul", label: "Nairobi · streetwear", title: "Colour, denim, and personality", note: "Let a vivid layer or accessory lead; keep the rest comfortable and straightforward, like the expressive streetwear seen in Nairobi.", publisher: "Nation Africa", href: "https://nation.africa/kenya/life-and-style/bensoul-why-i-walked-away-from-chasing-bangers-to-record-my-dream-reggae-album-11205540", image: "https://images.unsplash.com/photo-1744297428826-0a575d7033f6?auto=format&fit=crop&w=900&q=84", photoCredit: "Dwayne joe · Unsplash", alt: "Two men in modern streetwear photographed in Nairobi; outfit inspiration, not Bensoul" },
    { country: "Kenya", name: "Njerae", label: "Nairobi · patterned separates", title: "Pattern up top, easy denim below", note: "Balance a print-led top with wide-leg denim and simple jewelry for an expressive Nairobi city look.", publisher: "Pulse Kenya", href: "https://www.pulse.co.ke/story/when-njerae-found-style-that-could-keep-up-with-her-guitar-2025102912212061823", image: "https://images.unsplash.com/photo-1788517640411-8670a77066af?auto=format&fit=crop&w=900&q=84", photoCredit: "Dwayne joe · Unsplash", alt: "Woman in a patterned scarf top and wide-leg jeans from a Nairobi fashion shoot; outfit inspiration, not Njerae" },
    { country: "South Africa", name: "Tyla", label: "Johannesburg · street style", title: "Streetwear with bold colour", note: "Bring a saturated palette into a relaxed city silhouette. The linked feature shows how Tyla carries Tsonga Xibelani references onto her tour.", publisher: "Briefly", href: "https://briefly.co.za/entertainment/celebrities/260974-tyla-reveals-tsonga-xibelani-skirts-inspired-apop-tour-outfits/", image: "https://images.unsplash.com/photo-1760509370990-29dc45600938?auto=format&fit=crop&w=900&q=84", photoCredit: "Ayanda Kunene · Unsplash", alt: "Woman in expressive streetwear photographed in Johannesburg; outfit inspiration, not Tyla" },
    { country: "South Africa", name: "SAMA 2026", label: "Johannesburg · city layers", title: "Easy layers, strong accessories", note: "Build an everyday look around one useful layer and a standout bag; the linked story explores South Africa's Afro-dandyism conversation.", publisher: "The Citizen", href: "https://www.citizen.co.za/lifestyle/fashion-and-beauty/samas-afro-dandyism-dress-code-explained/", image: "https://images.unsplash.com/photo-1715900764368-ade4cb9859e6?auto=format&fit=crop&w=900&q=84", photoCredit: "Lesego Moloi · Unsplash", alt: "Man carrying a bag on a Johannesburg street; outfit inspiration, not a SAMA award photo" },
    { country: "United Kingdom", name: "Central Cee", label: "London · layered outerwear", title: "Dark outerwear over streetwear", note: "Start with relaxed denim and a long coat, then finish with a cap for an easy London streetwear direction.", publisher: "GQ Hong Kong", href: "https://gqhongkong.com/en/style-en/gq-hype-digital-cover-central-cee", image: "https://images.unsplash.com/photo-1707300787641-d731c873758c?auto=format&fit=crop&w=900&q=84", photoCredit: "Tânia Mousinho · Unsplash", alt: "Man in a dark puffer jacket and cap on a London street; outfit inspiration, not Central Cee" },
    { country: "United States", name: "A$AP Rocky", label: "New York · leather layers", title: "A sharp leather layer", note: "A leather jacket and sunglasses make a bold New York street look; open the linked story for A$AP Rocky's own style cues.", publisher: "Vogue", href: "https://www.vogue.com/article/asap-rocky-borrows-from-the-rihanna-school-of-styling", image: "https://images.unsplash.com/photo-1599070361352-cfb5ca873d3d?auto=format&fit=crop&w=900&q=84", photoCredit: "Erick Reyes · Unsplash", alt: "Man in a black leather jacket and sunglasses in SoHo, New York; outfit inspiration, not A$AP Rocky" },
    { country: "Canada", name: "Drake", label: "Toronto · city layers", title: "Layered for Toronto streets", note: "A dark jacket, cap and practical bag make an easy, weather-ready street outfit; Drake's linked style story shows how to take a look more maximal.", publisher: "Vanity Fair", href: "https://www.vanityfair.com/story/drake-juliet-charlotte-stylist-sessions-interview", image: "https://images.unsplash.com/photo-1492106165493-1ef665b928e3?auto=format&fit=crop&w=900&q=84", photoCredit: "Alex Perri · Unsplash", alt: "Man in a dark jacket and cap on King Street in Toronto; outfit inspiration, not Drake" },
    { country: "Global", name: "The 2026 edit", label: "Global · modern tailoring", title: "Modern tailoring, with texture", note: "Use the relaxed proportions in this menswear report as a starting point, then ground them with texture and a familiar neutral.", publisher: "British GQ", href: "https://www.gq-magazine.co.uk/article/autumn-winter-2026-menswear-trends", image: "https://images.unsplash.com/photo-1764593008673-af6056758b4a?auto=format&fit=crop&w=900&q=84", photoCredit: "Dion Martins · Unsplash", alt: "Man in a textured jacket and patterned tie; global menswear inspiration" },
    { country: "Global", name: "GQ's 2026 trend report", label: "Global · street-style forecast", title: "Fresh trends, worn your way", note: "Use expert trend forecasts as a starting point, then adapt the proportions, colour and details to your own wardrobe.", publisher: "GQ", href: "https://www.gq.com/story/the-style-trends-that-will-define-2026-according-to-experts", image: "https://images.unsplash.com/photo-1774359535371-c9ea5ad2e8ec?auto=format&fit=crop&w=900&q=84", photoCredit: "Stella Soomlais · Unsplash", alt: "Woman in checkered trousers on a New York street; outfit inspiration" }
  ];

  function suggestedStyleCountry() {
    const zone = Intl.DateTimeFormat().resolvedOptions().timeZone || "";
    if (zone === "Africa/Lagos") return "Nigeria";
    if (zone === "Africa/Accra") return "Ghana";
    if (zone === "Africa/Nairobi") return "Kenya";
    if (zone === "Africa/Johannesburg") return "South Africa";
    if (zone === "Europe/London") return "United Kingdom";
    if (["America/Toronto", "America/Vancouver", "America/Edmonton", "America/Winnipeg", "America/Halifax", "America/St_Johns", "America/Regina", "America/Swift_Current", "America/Yellowknife", "America/Iqaluit", "America/Rankin_Inlet", "America/Resolute", "America/Atikokan", "America/Thunder_Bay", "America/Whitehorse", "America/Dawson", "America/Creston", "America/Fort_Nelson", "America/Goose_Bay", "America/Moncton", "America/Blanc-Sablon"].includes(zone)) return "Canada";
    if (/^America\/(New_York|Detroit|Indiana\/|Kentucky\/|Chicago|North_Dakota\/|Denver|Boise|Phoenix|Los_Angeles|Anchorage|Juneau|Sitka|Nome|Adak|Honolulu|Atka)/.test(zone)) return "United States";
    return "Global";
  }

  function homeBrandEdit() {
    const labelLinks = homeStyleLabels.map(label => `<a class="brand-logo brand-logo--${label.style}" href="${label.href}" target="_blank" rel="noopener noreferrer" aria-label="Visit ${escapeHTML(label.name)} official website"><span>${escapeHTML(label.name)}</span><span class="brand-logo-arrow" aria-hidden="true">↗</span></a>`).join("");
    const repeatedLabels = homeStyleLabels.map(label => `<a class="brand-logo brand-logo--${label.style}" href="${label.href}" target="_blank" rel="noopener noreferrer" tabindex="-1" aria-label="Visit ${escapeHTML(label.name)} official website"><span>${escapeHTML(label.name)}</span><span class="brand-logo-arrow" aria-hidden="true">↗</span></a>`).join("");
    const cards = homeBrandLooks.map((look, index) => `<a class="brand-look-card brand-look-card--${look.style}" href="${look.href}" target="_blank" rel="noopener noreferrer" style="--look-index:${index}" aria-label="Explore ${escapeHTML(look.brand)}: ${escapeHTML(look.title)} at the official store"><div class="brand-look-image"><img src="${look.image}" alt="${escapeHTML(look.alt)}" loading="lazy"><span class="brand-look-label">${escapeHTML(look.brand)}</span><span class="brand-look-arrow" aria-hidden="true">↗</span></div><div class="brand-look-copy"><span>${escapeHTML(look.note)}</span><h3>${escapeHTML(look.title)}</h3><span class="brand-look-link">Explore official store <span aria-hidden="true">↗</span></span></div></a>`).join("");
    const menCards = homeMenLooks.map((look, index) => `<a class="brand-look-card brand-look-card--${look.style}" href="${look.href}" target="_blank" rel="noopener noreferrer" style="--look-index:${index}" aria-label="Explore ${escapeHTML(look.brand)}: ${escapeHTML(look.title)} at the official store"><div class="brand-look-image"><img src="${look.image}" alt="${escapeHTML(look.alt)}" loading="lazy"><span class="brand-look-label">${escapeHTML(look.brand)}</span><span class="brand-look-arrow" aria-hidden="true">↗</span></div><div class="brand-look-copy"><span>${escapeHTML(look.note)}</span><h3>${escapeHTML(look.title)}</h3><span class="brand-look-link">Explore official store <span aria-hidden="true">↗</span></span></div></a>`).join("");
    return `<section class="home-brand-edit" aria-labelledby="home-brand-title"><div class="home-brand-heading"><div><p class="eyebrow">THE FITOUT STYLE EDIT</p><h2 id="home-brand-title">A little inspiration from labels you love.</h2><p>Fresh outfit ideas, from everyday denim to sunny-day finishing touches.</p></div><span class="brand-edit-index">CURATED FOR YOUR NEXT LOOK <span>✳</span></span></div><div class="brand-ribbon" role="region" aria-label="Featured fashion labels"><div class="brand-ribbon-track">${labelLinks}<span class="brand-ribbon-duplicate" aria-hidden="true">${repeatedLabels}</span></div></div><div class="brand-look-grid">${cards}</div><section class="home-mens-edit" aria-labelledby="home-mens-title"><div class="home-mens-heading"><p class="eyebrow">THE MEN’S EDIT</p><h3 id="home-mens-title">Denim to wide-leg, styled for real days.</h3><p>Four easy directions: smart denim, a hoodie, relaxed baggy jeans and palazzo-inspired volume.</p></div><div class="brand-look-grid brand-look-grid--mens">${menCards}</div></section><p class="brand-edit-note">Editorial outfit inspiration · links open each brand’s official website.</p></section>`;
  }

  function homeStyleRadar() {
    const suggestedCountry = suggestedStyleCountry();
    const country = styleRadarCountries.includes(state.settings.country) ? state.settings.country : suggestedCountry;
    const countryOptions = styleRadarCountries.map(option => `<option value="${escapeHTML(option)}" ${country === option ? "selected" : ""}>${option === "Global" ? "Global edit" : escapeHTML(option)}</option>`).join("");
    const localLooks = styleRadarLooks.filter(look => look.country === country);
    const globalLooks = country === "Global" ? [] : styleRadarLooks.filter(look => look.country === "Global").slice(0, 1);
    const looks = [...localLooks, ...globalLooks];
    const cards = looks.map((look, index) => `<a class="brand-look-card style-radar-card" href="${escapeHTML(look.href)}" target="_blank" rel="noopener noreferrer" style="--look-index:${index}" aria-label="Read ${escapeHTML(look.publisher)} story: ${escapeHTML(look.title)}"><div class="brand-look-image"><img src="${escapeHTML(look.image)}" alt="${escapeHTML(look.alt)}" loading="lazy"><span class="brand-look-label">${escapeHTML(look.label)}</span><span class="brand-look-arrow" aria-hidden="true">↗</span></div><div class="brand-look-copy"><span>${escapeHTML(look.publisher)} · STYLE STORY</span><h3>${escapeHTML(look.title)}</h3><p class="style-radar-note">${escapeHTML(look.note)}</p><span class="style-radar-credit">Photo: ${escapeHTML(look.photoCredit)}</span><span class="brand-look-link">Read ${escapeHTML(look.publisher)} story <span aria-hidden="true">↗</span></span></div></a>`).join("");
    return `<section class="home-style-radar" aria-labelledby="style-radar-title"><div class="style-radar-heading"><div><p class="eyebrow">FROM THE CULTURE TO YOUR CLOSET</p><h2 id="style-radar-title">Style Radar</h2><p>Celebrity looks and current trend notes, translated into ideas you can make your own.</p></div><div class="style-radar-picker"><label for="style-radar-country">Stories for</label><select id="style-radar-country" aria-label="Choose a country for celebrity style stories">${countryOptions}</select><small>${country === suggestedCountry ? "Suggested from your time zone" : "Your chosen country"} · change anytime</small></div></div><div class="style-radar-grid" aria-live="polite">${cards}</div><p class="style-radar-disclosure">Each card uses a distinct country-specific outfit photo, credited to its photographer. Linked editorials cover the named celebrity; photos are local outfit references, not celebrity portraits.</p></section>`;
  }

  function renderHome() {
    const firstName = String(state.settings.name || "").trim().split(/\s+/)[0];
    const greeting = firstName ? `Good morning, <em>${escapeHTML(firstName)}.</em>` : "Good morning.";
    const profileItems = state.items.filter(itemIsForCurrentWearer);
    const savedCount = state.outfits.length;
    const plannedCount = state.plans.length;
    const categories = new Set(profileItems.map(item => item.category)).size;
    const scheduled = [...state.plans].filter(plan => plan.date >= localDateKey(new Date())).sort((a, b) => a.date.localeCompare(b.date)).slice(0, 3);
    const plansMarkup = scheduled.length ? scheduled.map(plan => {
      const date = new Date(`${plan.date}T12:00:00`);
      return `<div class="mini-plan"><span class="plan-date"><strong>${date.getDate()}</strong><small>${escapeHTML(date.toLocaleDateString(undefined, { month: "short" }))}</small></span><span class="mini-plan-copy"><strong>${escapeHTML(plan.occasion || "Outfit planned")}</strong><small>${escapeHTML(plan.title || "A look from your wardrobe")}</small></span><span class="plan-status">Planned</span></div>`;
    }).join("") : `<p class="empty-inline">Your upcoming plans will appear here. Save a look, then add it to a day in your planner.</p>`;
    return `<div class="home-welcome"><div><p class="eyebrow">A LITTLE INTENTION GOES A LONG WAY</p><h1>${greeting}</h1></div>${dateMarkup()}</div>
      <div class="home-top-grid"><article class="hero-card"><div class="hero-content"><span class="hero-kicker">YOUR STYLE, CONSIDERED</span><h2>Get dressed with a little more intention.</h2><p>Start with the pieces you already love. Find a combination that feels like you and fits the day ahead.</p><button class="button" data-view="stylist">Open your stylist ${icon("arrow")}</button></div><span class="hero-quiet-note">A good outfit feels like you.</span></article>${weatherCard()}</div>
      <div class="stat-strip"><div class="stat-item"><span class="stat-icon">${icon("hanger")}</span><span class="stat-copy"><small>In your wardrobe</small><strong>${profileItems.length}</strong></span></div><div class="stat-item"><span class="stat-icon">${icon("sparkles")}</span><span class="stat-copy"><small>Possible pairings</small><strong>${estimatedCombinations()}</strong></span></div><div class="stat-item"><span class="stat-icon">${icon("heart")}</span><span class="stat-copy"><small>Saved looks</small><strong>${savedCount}</strong></span></div><div class="stat-item"><span class="stat-icon">${icon("calendar")}</span><span class="stat-copy"><small>Planned outfits</small><strong>${plannedCount}</strong></span></div></div>
      ${homeDailyLook()}
      <div class="home-main-grid"><div>${homeWardrobe()}</div><section class="card inspiration-card"><a href="https://unsplash.com/s/photos/minimal-fashion-style" target="_blank" rel="noreferrer" aria-label="Explore a fashion look on Unsplash"><div class="inspiration-image"><span class="image-label">THE EDIT · 01</span></div></a><div class="inspiration-copy"><div><h3>Wear what feels like you.</h3><p>A little inspiration for your next look · Unsplash</p></div><button class="round-action" data-view="explore" aria-label="Explore style inspiration">${icon("arrow")}</button></div></section></div>
      <div class="home-lower-grid"><section class="card card-pad"><div class="section-title-row"><div><p class="eyebrow">COMING UP</p><h2>On your calendar</h2></div><button class="section-link" data-view="planner">Open planner ${icon("arrow")}</button></div><div class="mini-plan-list">${plansMarkup}</div></section><section class="card card-pad"><div class="section-title-row"><div><p class="eyebrow">YOUR COLLECTION</p><h2>Closet at a glance</h2></div><button class="section-link" data-view="wardrobe">View all ${icon("arrow")}</button></div>${profileItems.length ? `<div class="mini-plan-list">${CATEGORIES.filter(category => profileItems.some(item => item.category === category)).slice(0, 4).map(category => `<div class="mini-plan"><span class="stat-icon">${icon(categoryIcon(category))}</span><span class="mini-plan-copy"><strong>${escapeHTML(category)}</strong><small>${profileItems.filter(item => item.category === category).length} pieces</small></span><span class="plan-status">${icon("arrow")}</span></div>`).join("")}</div>` : `<p class="empty-inline">Your closet will feel more like yours as you add pieces to it.</p><button class="button button-light" data-action="add-item">${icon("plus")} Add a piece</button>`}</section></div>
      ${homeBrandEdit()}${homeStyleRadar()}`;
  }

  function pageHeading(eyebrow, title, subtitle, action = "") {
    return `<header class="page-heading"><div><p class="eyebrow">${escapeHTML(eyebrow)}</p><h1>${title}</h1>${subtitle ? `<p class="subheading">${escapeHTML(subtitle)}</p>` : ""}</div>${action ? `<div class="page-heading-actions">${action}</div>` : ""}</header>`;
  }

  function wardrobeCard(item, compact = false, index = 0) {
    const src = photoOf(item);
    const category = item.category || "Other";
    const shape = category === "Shoes" || category === "Bags" ? "square" : category === "Accessories" ? "wide" : "portrait";
    const occasions = (item.occasions || []).slice(0, 2);
    return `<article class="clothing-card" data-item-id="${escapeHTML(item.id)}" style="--tile-index:${index}"><div class="clothing-photo ${src ? "" : `is-placeholder shape-${shape}`}" >${src ? `<img class="clothing-image" src="${src}" alt="${escapeHTML(item.name || category)}" loading="lazy">` : `<span class="clothing-image-placeholder">${icon(categoryIcon(category))}</span>`}<span class="chip clothing-category">${escapeHTML(item.type || category)}</span><div class="clothing-card-tools"><button class="round-action clothing-heart ${item.favorite ? "is-saved" : ""}" data-action="toggle-item-favorite" data-item-id="${escapeHTML(item.id)}" aria-label="${item.favorite ? "Remove from" : "Add to"} favourites" aria-pressed="${Boolean(item.favorite)}">${icon("heart")}</button><button class="round-action clothing-edit" data-action="edit-item" data-item-id="${escapeHTML(item.id)}" aria-label="Edit ${escapeHTML(item.name || category)}">${icon("edit")}</button></div><button class="clothing-photo-open" type="button" data-action="edit-item" data-item-id="${escapeHTML(item.id)}" aria-label="View ${escapeHTML(item.name || category)} details"></button></div><div class="clothing-info"><div class="clothing-name-row"><h3>${escapeHTML(item.name || category)}</h3>${item.favorite ? `<span class="favorite-label">LOVED</span>` : ""}</div><p class="clothing-color"><span class="color-dot" style="background:${escapeHTML(colorHex(item.color))}"></span>${escapeHTML(item.color || "Color not set")}</p>${compact ? "" : `${occasions.length ? `<div class="clothing-occasions">${occasions.map(value => `<span>${escapeHTML(value)}</span>`).join("")}</div>` : ""}${item.notes ? `<p class="clothing-meta">${escapeHTML(item.notes)}</p>` : ""}`}</div></article>`;
  }

  function wardrobeItems() {
    const search = wardrobeSearch.trim().toLowerCase();
    const filtered = state.items.filter(item => itemIsForCurrentWearer(item) && (wardrobeFilter === "All" || item.category === wardrobeFilter) && (!wardrobeTypeFilter || item.type === wardrobeTypeFilter) && (!search || `${item.name} ${item.category} ${item.type || ""} ${item.color} ${item.notes} ${(item.occasions || []).join(" ")}`.toLowerCase().includes(search)));
    if (wardrobeSort === "name") filtered.sort((a, b) => (a.name || a.category || "").localeCompare(b.name || b.category || ""));
    else if (wardrobeSort === "favourites") filtered.sort((a, b) => Number(Boolean(b.favorite)) - Number(Boolean(a.favorite)) || (b.createdAt || 0) - (a.createdAt || 0));
    else filtered.sort((a, b) => (b.createdAt || 0) - (a.createdAt || 0));
    return filtered;
  }

  function renderWardrobeContent() {
    const profileItems = state.items.filter(itemIsForCurrentWearer);
    if (!profileItems.length && !state.items.length) return `<section class="card wardrobe-empty wardrobe-first-run"><span class="empty-illustration">${icon("hanger")}</span><p class="eyebrow">YOUR CLOSET, STARTING HERE</p><h2>Make room for the pieces you love.</h2><p>Add real photos of your clothes, shoes, underwear and accessories. FITOUT will organise the pieces you own and build outfit ideas from your actual closet.</p><div class="empty-actions"><button class="button button-primary" data-action="add-item">${icon("upload")} Add your first pieces</button><button class="button button-light" data-view="stylist">Meet your stylist</button></div><small class="wardrobe-privacy-note">Your wardrobe photos stay in this browser on this device.</small></section>`;
    if (!profileItems.length) return `<section class="card wardrobe-empty"><span class="empty-illustration">${icon("user")}</span><h2>No pieces for ${escapeHTML(wearerLabel().toLowerCase())} yet.</h2><p>Add wardrobe pieces for this profile, or change who you are dressing for in Profile.</p><button class="button button-primary" data-action="add-item">${icon("plus")} Add a piece</button></section>`;
    const filtered = wardrobeItems();
    if (!filtered.length) return `<section class="card wardrobe-empty"><span class="empty-illustration">${icon("search")}</span><h2>No pieces found.</h2><p>Try another search or choose a different category.</p><button class="button button-light" data-action="reset-wardrobe-filter">Show all pieces</button></section>`;
    return `${wardrobeRackMarkup(filtered)}<div class="board-result-line"><span>Showing <strong>${filtered.length}</strong> of ${profileItems.length} pieces for ${escapeHTML(wearerLabel().toLowerCase())}</span><span>Tap a photo to edit the details</span></div><div class="closet-board" aria-label="Your wardrobe pieces">${filtered.map((item, index) => wardrobeCard(item, false, index)).join("")}<button class="closet-add-card" data-action="add-item"><span class="add-card-icon">${icon("plus")}</span><strong>Add a piece</strong><small>Bring another favourite into your closet</small></button></div>`;
  }

  function wardrobeRackMarkup(items) {
    const total = items.length;
    const center = ((wardrobeRackIndex % total) + total) % total;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const current = items[center];
    wardrobeRackIndex = center;
    const slots = (duplicate = false) => items.map((item, index) => {
      const src = photoOf(item);
      const isCurrent = index === center;
      const label = item.name || item.category || "Wardrobe piece";
      return `<button class="rack-slot ${isCurrent ? "is-current" : ""}" style="--rack-slot:${index};--rack-tilt:${index % 2 ? "1.4deg" : "-1.4deg"}" data-rack-index="${index}" data-action="edit-item" data-item-id="${escapeHTML(item.id)}" ${duplicate ? `tabindex="-1" aria-label=""` : `aria-label="Open ${escapeHTML(label)}"`} aria-current="${isCurrent ? "true" : "false"}"><span class="rack-visual"><span class="rack-hanger">${icon("hanger")}</span><span class="rack-item-photo">${src ? `<img src="${src}" alt="" loading="lazy">` : `<span class="rack-item-placeholder">${icon(categoryIcon(item.category))}</span>`}</span></span><span class="rack-item-label">${escapeHTML(label)}</span></button>`;
    }).join("");
    const set = duplicate => `<div class="rack-set" ${duplicate ? `aria-hidden="true"` : `role="group" aria-label="Wardrobe pieces"`}>${slots(duplicate)}</div>`;
    return `<section class="wardrobe-rack ${wardrobeRackPlaying ? "" : "is-motion-paused"}" id="wardrobe-rack" aria-label="Rotating wardrobe edit"><div class="rack-copy"><p class="eyebrow">THE WARDROBE EDIT</p><h2>Your pieces, in motion.</h2><p class="rack-description">A closer look at the pieces you actually own.</p><div class="rack-current-piece"><span>ON THE RAIL</span><strong id="rack-current-name">${escapeHTML(current.name || current.category || "Wardrobe piece")}</strong><small id="rack-current-details">${escapeHTML(current.type || current.category || "Other")}${current.color ? ` · ${escapeHTML(current.color)}` : ""}</small></div><div class="rack-controls"><button class="rack-control" type="button" data-action="wardrobe-rack-step" data-step="-1" aria-label="Previous wardrobe piece" ${total < 2 ? "disabled" : ""}>‹</button><button class="rack-motion-control" type="button" data-action="wardrobe-rack-toggle" aria-pressed="${wardrobeRackPlaying}" ${reduced ? "disabled" : ""}>${reduced ? "Motion reduced" : wardrobeRackPlaying ? "Pause motion" : "Play motion"}</button><button class="rack-control" type="button" data-action="wardrobe-rack-step" data-step="1" aria-label="Next wardrobe piece" ${total < 2 ? "disabled" : ""}>›</button></div></div><div class="rack-stage"><div class="rack-rail" aria-hidden="true"><span></span></div><div class="rack-viewport"><div class="rack-track" id="rack-track">${set(false)}${set(true)}</div></div><div class="rack-floor" aria-hidden="true"></div><span class="rack-counter"><span id="rack-counter-current">${String(center + 1).padStart(2, "0")}</span> <i>/</i> ${String(total).padStart(2, "0")}</span></div></section>`;
  }

  function refreshWardrobeRack() {
    const rack = $("#wardrobe-rack");
    const items = wardrobeItems();
    if (!rack || !items.length) return;
    const current = items[wardrobeRackIndex % items.length];
    const name = $("#rack-current-name", rack);
    const details = $("#rack-current-details", rack);
    const counter = $("#rack-counter-current", rack);
    if (name) name.textContent = current.name || current.category || "Wardrobe piece";
    if (details) details.textContent = `${current.category || "Other"}${current.color ? ` · ${current.color}` : ""}`;
    if (counter) counter.textContent = String(wardrobeRackIndex + 1).padStart(2, "0");
    rack.dataset.currentIndex = String(wardrobeRackIndex);
    $$(".rack-slot", rack).forEach(slot => {
      const isCurrent = Number(slot.dataset.rackIndex) === wardrobeRackIndex;
      slot.classList.toggle("is-current", isCurrent);
      slot.setAttribute("aria-current", String(isCurrent));
    });
  }

  function rackModulo(value, length) { return ((value % length) + length) % length; }

  function wardrobeRackMetrics(rack) {
    const viewport = $(".rack-viewport", rack);
    const track = $("#rack-track", rack);
    const set = $(".rack-set", track);
    const firstSlot = $(".rack-slot", set);
    if (!viewport || !track || !set || !firstSlot) return null;
    const setStyle = window.getComputedStyle(set);
    const cardWidth = firstSlot.getBoundingClientRect().width;
    const gap = parseFloat(setStyle.columnGap || setStyle.gap) || 0;
    const loopWidth = set.getBoundingClientRect().width;
    if (!cardWidth || !loopWidth) return null;
    return { viewport, track, set, cardWidth, gap, stepWidth: cardWidth + gap, loopWidth, viewportWidth: viewport.clientWidth, firstCenter: (parseFloat(setStyle.paddingLeft) || 0) + cardWidth / 2 };
  }

  function setWardrobeRackPosition(rack, metrics, position) {
    wardrobeRackLastPosition = rackModulo(position, metrics.loopWidth);
    metrics.track.style.transform = `translate3d(${-wardrobeRackLastPosition}px,0,0)`;
  }

  function syncWardrobeRackMotion() {
    if (wardrobeRackFrame !== null) window.cancelAnimationFrame(wardrobeRackFrame);
    wardrobeRackFrame = null;
    const rack = $("#wardrobe-rack");
    const items = wardrobeItems();
    if (view !== "wardrobe" || !rack || !items.length) return;
    const metrics = wardrobeRackMetrics(rack);
    if (!metrics) return;
    if (wardrobeRackLastPosition === null || wardrobeRackLoopWidth !== metrics.loopWidth) {
      const centered = metrics.firstCenter + wardrobeRackIndex * metrics.stepWidth - metrics.viewportWidth / 2;
      wardrobeRackLastPosition = rackModulo(metrics.loopWidth + centered, metrics.loopWidth);
    }
    wardrobeRackLoopWidth = metrics.loopWidth;
    setWardrobeRackPosition(rack, metrics, wardrobeRackLastPosition);
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced || (!wardrobeRackPlaying && !wardrobeRackSeek) || items.length < 2 && !wardrobeRackSeek) return;

    let previousTime = 0;
    const speed = 30;
    const tick = now => {
      if (view !== "wardrobe" || !document.body.contains(rack)) { wardrobeRackFrame = null; return; }
      const delta = previousTime ? Math.min((now - previousTime) / 1000, .06) : 0;
      previousTime = now;
      if (wardrobeRackSeek) {
        if (!wardrobeRackSeek.startedAt) wardrobeRackSeek.startedAt = now;
        const progress = Math.min((now - wardrobeRackSeek.startedAt) / 720, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        setWardrobeRackPosition(rack, metrics, wardrobeRackSeek.from + (wardrobeRackSeek.to - wardrobeRackSeek.from) * eased);
        if (progress >= 1) wardrobeRackSeek = null;
      } else if (wardrobeRackPlaying) {
        setWardrobeRackPosition(rack, metrics, wardrobeRackLastPosition + speed * delta);
      }
      const centerPosition = wardrobeRackLastPosition + metrics.viewportWidth / 2;
      const rawIndex = Math.round((centerPosition - metrics.firstCenter) / metrics.stepWidth);
      const activeIndex = rackModulo(rawIndex, items.length);
      if (activeIndex !== wardrobeRackIndex) { wardrobeRackIndex = activeIndex; refreshWardrobeRack(); }
      if (!wardrobeRackPlaying && !wardrobeRackSeek) { wardrobeRackFrame = null; return; }
      wardrobeRackFrame = window.requestAnimationFrame(tick);
    };
    wardrobeRackFrame = window.requestAnimationFrame(tick);
  }

  function stepWardrobeRack(direction) {
    const items = wardrobeItems();
    const rack = $("#wardrobe-rack");
    if (!rack || items.length < 2) return;
    const metrics = wardrobeRackMetrics(rack);
    if (!metrics) return;
    const nextIndex = rackModulo(wardrobeRackIndex + Math.sign(direction), items.length);
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const currentPosition = wardrobeRackLastPosition ?? rackModulo(metrics.loopWidth + metrics.firstCenter + wardrobeRackIndex * metrics.stepWidth - metrics.viewportWidth / 2, metrics.loopWidth);
    if (reduced) {
      wardrobeRackSeek = null;
      setWardrobeRackPosition(rack, metrics, currentPosition + Math.sign(direction) * metrics.stepWidth);
      wardrobeRackIndex = nextIndex;
      refreshWardrobeRack();
      return;
    }
    wardrobeRackSeek = { from: currentPosition, to: currentPosition + Math.sign(direction) * metrics.stepWidth, startedAt: 0 };
    syncWardrobeRackMotion();
  }
  function renderWardrobe() {
    const heading = pageHeading("MY WARDROBE", "Your closet, in full colour.", "A living collection of pieces you really own. Save favourites, add details and find new ways to wear them.", `<button class="button button-primary" data-action="add-item">${icon("plus")} Add pieces</button>`);
    const profileItems = state.items.filter(itemIsForCurrentWearer);
    const cats = categoryNames().map(name => {
      const count = name === "All" ? profileItems.length : profileItems.filter(item => item.category === name).length;
      return `<button class="filter-pill ${wardrobeFilter === name ? "is-active" : ""}" data-action="wardrobe-filter" data-filter="${escapeHTML(name)}" aria-pressed="${wardrobeFilter === name}">${escapeHTML(name)}<span class="filter-count">${count}</span></button>`;
    }).join("");
    const typeFilter = renderTypeFilter("wardrobe-type-filter", profileItems.filter(item => wardrobeFilter === "All" || item.category === wardrobeFilter), wardrobeTypeFilter);
    const summary = `<div class="wardrobe-summary"><span><strong>${profileItems.length}</strong> pieces</span><span class="summary-divider"></span><span><strong>${estimatedCombinations()}</strong> possible pairings</span><span class="summary-divider"></span><span><strong>${new Set(profileItems.map(item => item.category)).size}</strong> categories</span></div>`;
    return `${heading}<div class="wardrobe-toolbar"><nav class="filter-pills" aria-label="Wardrobe category filters">${cats}</nav><div class="wardrobe-controls"><label class="wardrobe-search">${icon("search")}<input id="wardrobe-search" type="search" value="${escapeHTML(wardrobeSearch)}" placeholder="Search pieces" aria-label="Search wardrobe pieces"></label>${typeFilter}<label class="wardrobe-sort-label"><span>Sort</span><select id="wardrobe-sort" aria-label="Sort wardrobe"><option value="recent" ${wardrobeSort === "recent" ? "selected" : ""}>Recently added</option><option value="name" ${wardrobeSort === "name" ? "selected" : ""}>Name A–Z</option><option value="favourites" ${wardrobeSort === "favourites" ? "selected" : ""}>Favourites first</option></select></label></div></div>${summary}<div class="wardrobe-content" aria-live="polite">${renderWardrobeContent()}</div>`;
  }

  function qualityBucket(item) {
    const note = `${item.name} ${item.type || ""} ${item.notes || ""}`.toLowerCase();
    const group = String(item.category || "").toLowerCase();
    if (["tops", "top", "shirt", "blouse", "t-shirt", "tee", "sweater", "hoodie"].some(word => note.includes(word)) || group === "tops") return "tops";
    if (["bottoms", "trousers", "pants", "jeans", "shorts", "skirt"].some(word => note.includes(word)) || group === "bottoms") return "bottoms";
    if (["dresses", "dress", "jumpsuit", "romper"].some(word => note.includes(word)) || group === "dresses") return "dresses";
    if (["outerwear", "jacket", "coat", "blazer", "cardigan", "raincoat"].some(word => note.includes(word)) || group === "outerwear") return "outerwear";
    if (["shoes", "shoe", "sneaker", "boot", "sandal", "heel", "loafer"].some(word => note.includes(word)) || group === "shoes") return "shoes";
    if (group === "accessories" || group === "bags") return "accessories";
    return "other";
  }

  function activeWearerAudience() {
    return ITEM_AUDIENCES.includes(state.settings.wearerAudience) ? state.settings.wearerAudience : "Everyone";
  }

  function itemIsForCurrentWearer(item) {
    const profileAudience = activeWearerAudience();
    const itemAudience = ITEM_AUDIENCES.includes(item?.audience) ? item.audience : "Everyone";
    return profileAudience === "Everyone" || itemAudience === "Everyone" || itemAudience === profileAudience;
  }

  function wearerLabel(audience = activeWearerAudience()) {
    return ({ Everyone: "Everyone / shared wardrobe", Men: "Man", Women: "Woman", Kids: "Kids" })[audience] || "Everyone / shared wardrobe";
  }

  function neutralColor(color) {
    return /black|white|ivory|cream|beige|tan|brown|grey|gray|navy|denim|olive|khaki|camel|stone|silver|gold/i.test(color || "");
  }

  function colorHarmony(first, second) {
    const a = String(first || "").toLowerCase();
    const b = String(second || "").toLowerCase();
    if (!a || !b || a === b) return 4;
    if (neutralColor(a) && neutralColor(b)) return 4;
    const pairs = [["blue", "orange"], ["green", "pink"], ["purple", "yellow"], ["red", "navy"], ["brown", "blue"], ["olive", "cream"], ["burgundy", "beige"]];
    if (pairs.some(([left, right]) => (a.includes(left) && b.includes(right)) || (a.includes(right) && b.includes(left)))) return 3;
    return 1;
  }

  function weatherForStyling() {
    if (!state.weather) return { temp: 23, rain: 0, description: "comfortable conditions" };
    const w = state.weather;
    return { temp: Number(w.feelsLike ?? w.temp), rain: Number(w.rainChance || 0), description: weatherDescription(w.code) };
  }

  function itemScore(item, occasion, preferredColor = "") {
    let score = 0;
    const weather = weatherForStyling();
    const note = `${item.name} ${item.type || ""} ${item.notes || ""}`.toLowerCase();
    if ((item.occasions || []).some(value => value.toLowerCase() === occasion.toLowerCase())) score += 5;
    if ((item.occasions || []).some(value => /everyday|versatile/i.test(value))) score += 2;
    if (item.favorite) score += 1;
    if (preferredColor && item.color?.toLowerCase().includes(preferredColor.toLowerCase())) score += 1;
    if (weather.temp >= 29 && /linen|cotton|light|breathable|short|sandal/i.test(note)) score += 3;
    if (weather.temp <= 19 && qualityBucket(item) === "outerwear") score += 4;
    if (weather.rain >= 45 && /waterproof|rain|boot|closed/i.test(note)) score += 3;
    if (["Wedding", "Business meeting", "Work", "Graduation", "Church"].includes(occasion) && /formal|tailor|dress|suit|heel|loafer|blazer/i.test(note)) score += 2;
    if (["Beach", "Sports"].includes(occasion) && /sport|swim|beach|sandal|sneaker|short/i.test(note)) score += 3;
    return score;
  }

  function chooseFrom(items, occasion, cycle, preferredColor = "") {
    if (!items.length) return null;
    const ranked = [...items].sort((a, b) => itemScore(b, occasion, preferredColor) - itemScore(a, occasion, preferredColor) || (b.createdAt || 0) - (a.createdAt || 0));
    const top = ranked.slice(0, Math.min(ranked.length, 4));
    return top[cycle % top.length];
  }

  function buildOutfit(occasion = "Everyday", vibe = "Easy and considered", cycle = 0) {
    const clothes = state.items.filter(item => itemIsForCurrentWearer(item) && !["Bags", "Accessories", "Underwear", "Socks & hosiery", "Other"].includes(item.category));
    const dresses = clothes.filter(item => qualityBucket(item) === "dresses");
    const tops = clothes.filter(item => qualityBucket(item) === "tops");
    const bottoms = clothes.filter(item => qualityBucket(item) === "bottoms");
    const shoes = clothes.filter(item => qualityBucket(item) === "shoes");
    const outerwear = clothes.filter(item => qualityBucket(item) === "outerwear");
    const accessories = state.items.filter(item => itemIsForCurrentWearer(item) && ["Accessories", "Socks & hosiery"].includes(item.category));
    const bags = state.items.filter(item => itemIsForCurrentWearer(item) && item.category === "Bags");
    const chosen = [];
    let anchor = null;
    if (dresses.length) {
      anchor = chooseFrom(dresses, occasion, cycle);
      if (anchor) chosen.push(anchor);
    }
    if (!anchor && tops.length && bottoms.length) {
      anchor = chooseFrom(tops, occasion, cycle);
      chosen.push(anchor);
      const compatible = [...bottoms].sort((a, b) => {
        const sA = colorHarmony(anchor.color, a.color) * 3 + itemScore(a, occasion);
        const sB = colorHarmony(anchor.color, b.color) * 3 + itemScore(b, occasion);
        return sB - sA;
      });
      const pool = compatible.slice(0, Math.min(compatible.length, 4));
      const bottom = pool[cycle % pool.length];
      if (bottom) chosen.push(bottom);
    }
    if (!chosen.length) return null;
    const weather = weatherForStyling();
    const chosenColor = anchor?.color || chosen[0]?.color || "";
    const chosenShoes = chooseFrom(shoes, occasion, cycle, chosenColor);
    if (chosenShoes) chosen.push(chosenShoes);
    if ((weather.temp <= 21 || weather.rain >= 45) && outerwear.length) {
      const layer = chooseFrom(outerwear, occasion, cycle, chosenColor);
      if (layer && !chosen.some(item => item.id === layer.id)) chosen.push(layer);
    }
    if (accessories.length && chosen.length < 5) {
      const accessory = chooseFrom(accessories, occasion, cycle, chosenColor);
      if (accessory && !chosen.some(item => item.id === accessory.id)) chosen.push(accessory);
    }
    if (bags.length && chosen.length < 6) {
      const bag = chooseFrom(bags, occasion, cycle, chosenColor);
      if (bag && !chosen.some(item => item.id === bag.id)) chosen.push(bag);
    }
    const colors = [...new Set(chosen.map(item => item.color).filter(Boolean))];
    const reasons = [];
    reasons.push(`${occasion} appropriate`);
    if (state.weather) reasons.push(`${Math.round(weather.temp)}° feels like`);
    if (colors.length > 1) reasons.push(colorHarmony(colors[0], colors[1]) >= 3 ? "Colors work together" : `${colors.slice(0, 2).join(" + ")} palette`);
    else if (colors.length) reasons.push(`${colors[0]} palette`);
    if (!state.weather) reasons.push("Weather not set yet");
    return { id: uid(), title: outfitTitle(occasion, cycle), occasion, vibe, ids: chosen.map(item => item.id), reasons, createdAt: Date.now() };
  }

  function outfitTitle(occasion, cycle = 0) {
    const names = ["A considered combination", "The easy answer", "A fresh way to wear it", "Your day, well dressed"];
    return names[cycle % names.length];
  }

  function outfitCard(outfit, options = {}) {
    const pieces = (outfit.ids || []).map(itemById).filter(Boolean);
    const images = pieces.length ? pieces.map(item => photoOf(item) ? `<img src="${photoOf(item)}" alt="${escapeHTML(item.name)}" loading="lazy">` : `<span class="saved-placeholder">${icon(categoryIcon(item.category))}</span>`).join("") : `<span class="saved-placeholder">${icon("sparkles")}</span>`;
    return `<article class="saved-card" data-outfit-id="${escapeHTML(outfit.id)}"><div class="saved-card-top">${images}</div><div class="saved-card-copy"><h3>${escapeHTML(outfit.title || "Saved look")}</h3><p>${escapeHTML(outfit.occasion || "Everyday")} · ${pieces.length} pieces${outfit.createdAt ? ` · ${escapeHTML(shortDate(new Date(outfit.createdAt).toISOString().slice(0, 10)))}` : ""}</p><div class="saved-card-actions">${options.plan === false ? "" : `<button class="button button-light" data-action="plan-outfit" data-outfit-id="${escapeHTML(outfit.id)}">${icon("calendar")} Plan it</button>`}<button class="button button-light" data-action="view-outfit" data-outfit-id="${escapeHTML(outfit.id)}">${icon("sparkles")} View look</button><button class="button button-danger" data-action="remove-outfit" data-outfit-id="${escapeHTML(outfit.id)}" aria-label="Remove saved look">${icon("trash")}</button></div></div></article>`;
  }

  function styleResult(outfit) {
    const pieces = (outfit.ids || []).map(itemById).filter(Boolean);
    if (!pieces.length) return "";
    return `<div class="outfit-result-header"><div><p class="eyebrow">YOUR WARDROBE MATCH</p><h2>${escapeHTML(outfit.title)}</h2><p>A ${escapeHTML(outfit.vibe || "balanced")} look for ${escapeHTML(outfit.occasion || "your day")} — using pieces you added.</p></div><span class="chip chip-gold">${icon("sparkles")} YOUR EDIT</span></div><div class="outfit-composition">${pieces.map(item => `<div class="outfit-piece"><div class="outfit-piece-image">${photoOf(item) ? `<img src="${photoOf(item)}" alt="${escapeHTML(item.name)}" loading="lazy">` : `<span class="outfit-piece-placeholder">${icon(categoryIcon(item.category))}</span>`}<span class="outfit-piece-label">${escapeHTML(item.type || item.category)}</span></div><p class="outfit-piece-name">${escapeHTML(item.name)}</p></div>`).join("")}</div><p class="eyebrow">WHY IT WORKS</p><div class="match-reasons">${outfit.reasons.map((reason, index) => `<span class="chip ${index === 0 ? "chip-olive" : ""}">${index === 0 ? icon("check") : icon("sparkleSmall")}${escapeHTML(reason)}</span>`).join("")}</div><div class="result-actions"><button class="button button-primary" data-action="save-look" data-match-id="${escapeHTML(outfit.id)}">${icon("heart")} Save this look</button><button class="button button-light" data-action="save-style-image" data-match-id="${escapeHTML(outfit.id)}">${icon("download")} Save outfit image</button><button class="button button-light" data-action="share-style-image" data-match-id="${escapeHTML(outfit.id)}">${icon("share")} Share outfit</button><button class="button button-light" data-action="plan-outfit" data-outfit-id="${escapeHTML(outfit.id)}">${icon("calendar")} Plan it</button><button class="button button-light" data-action="next-look">${icon("refresh")} Try another</button></div>${state.weather ? "" : `<p class="field-hint" style="margin-top:12px">Add your city to include current conditions in future matches.</p>`}`;
  }

  function renderStylist() {
    const header = pageHeading("FITOUT STYLIST", "A good outfit starts with what you own.", "Choose where you are going and how you want to feel. FITOUT will build a considered combination from your uploaded pieces.");
    const profileItems = state.items.filter(itemIsForCurrentWearer);
    const currentMatchFitsProfile = currentMatch?.ids?.every(id => itemById(id) && itemIsForCurrentWearer(itemById(id)));
    const resultsContent = !profileItems.length ? `<div class="stylist-results-empty"><span class="empty-illustration">${icon("hanger")}</span><h3>${state.items.length ? `Your stylist needs pieces for ${escapeHTML(wearerLabel().toLowerCase())}.` : "Your stylist needs your wardrobe first."}</h3><p>Add a few pieces you own to see combinations for different occasions. Nothing here is pre-filled with clothes you do not have.</p><button class="button button-primary" style="margin-top:15px" data-action="add-item">${icon("plus")} Add wardrobe pieces</button></div>` : currentMatchFitsProfile ? styleResult(currentMatch) : `<div class="stylist-results-empty"><span class="empty-illustration">${icon("sparkles")}</span><h3>Let's find your next look.</h3><p>Pick an occasion and style mood. We'll explain how the pieces, colours and weather fit together.</p></div>`;
    const weatherCopy = state.weather ? `<span class="field-hint">Using ${escapeHTML(state.weather.place)} · ${formatWeatherTemp(state.weather.temp)} · ${escapeHTML(weatherDescription(state.weather.code))}</span>` : `<button class="section-link" type="button" data-action="set-weather">${icon("location")} Add a city for weather-aware styling</button>`;
    return `${header}<div class="stylist-layout"><form class="card stylist-form" id="stylist-form"><h2>Dress for the day</h2><p>Your choices shape the look. We'll match them with your actual closet.</p><div class="field"><label for="stylist-occasion">Where are you going?</label><select id="stylist-occasion" name="occasion">${occasionOptions}</select></div><div class="field"><label for="stylist-vibe">How do you want to feel?</label><select id="stylist-vibe" name="vibe"><option>Easy and considered</option><option>Polished and confident</option><option>Relaxed and comfortable</option><option>Playful and expressive</option><option>Classic and understated</option></select></div><div class="field"><label>Conditions</label>${weatherCopy}</div><div class="field"><label for="stylist-notes">Anything else?</label><input id="stylist-notes" name="notes" placeholder="e.g. lots of walking, outdoor dinner" maxlength="120" /></div><button class="button button-primary" style="width:100%;margin-top:2px" type="submit" ${profileItems.length ? "" : "disabled"}>${icon("sparkles")} Find my look</button><p class="field-hint" style="margin:12px 0 0">Matches use the items and details you add. Image recognition and advanced AI styling need a connected AI service.</p></form><section class="card stylist-results">${resultsContent}</section></div>${renderOutfitBuilder()}`;
  }

  function builderItemIsAvailable(item) {
    return itemIsForCurrentWearer(item);
  }

  function builderOutfitMatch() {
    const pieces = [...selectedBuilderIds].map(itemById).filter(item => item && builderItemIsAvailable(item));
    const dress = pieces.some(item => item.category === "Dresses");
    const complete = dress || (pieces.some(item => item.category === "Tops") && pieces.some(item => item.category === "Bottoms"));
    if (!complete) return null;
    const audienceName = activeWearerAudience() === "Everyone" ? "Wardrobe" : wearerLabel();
    return { id: uid(), title: `${audienceName} outfit edit`, occasion: "Everyday", vibe: "Your own outfit board", ids: pieces.map(item => item.id), reasons: ["Built from your wardrobe", `${pieces.length} selected ${pieces.length === 1 ? "piece" : "pieces"}`], createdAt: Date.now() };
  }

  function builderSlot(label, items, className) {
    const content = items.length ? items.map(item => `<button class="builder-piece-card" data-action="builder-remove-item" data-item-id="${escapeHTML(item.id)}" aria-label="Remove ${escapeHTML(item.name || item.category)} from outfit"><span class="builder-piece-image">${photoOf(item) ? `<img src="${photoOf(item)}" alt="${escapeHTML(item.name || item.category)}" loading="lazy">` : `<span>${icon(categoryIcon(item.category))}</span>`}</span><span class="builder-piece-label">${escapeHTML(item.name || item.category)}</span></button>`).join("") : `<div class="builder-piece-empty"><span>${icon(categoryIcon(label))}</span><small>Add ${escapeHTML(label.toLowerCase())}</small></div>`;
    return `<div class="builder-stage-slot ${className} ${items.length ? "has-items" : "is-empty"}"><span class="builder-slot-title">${escapeHTML(label)}</span><div class="builder-piece-stack">${content}</div></div>`;
  }

  function renderOutfitBuilder() {
    const categories = categoryNames().map(category => `<button class="builder-category ${selectedBuilderCategory === category ? "is-active" : ""}" data-action="builder-category" data-category="${escapeHTML(category)}" aria-pressed="${selectedBuilderCategory === category}">${escapeHTML(category === "All" ? "All pieces" : category)}</button>`).join("");
    const categoryItems = state.items.filter(item => builderItemIsAvailable(item)).filter(item => selectedBuilderCategory === "All" || item.category === selectedBuilderCategory);
    const typeFilter = renderTypeFilter("builder-type-filter", categoryItems, selectedBuilderType);
    const availableItems = categoryItems.filter(item => !selectedBuilderType || item.type === selectedBuilderType);
    const selection = [...selectedBuilderIds].map(itemById).filter(item => item && builderItemIsAvailable(item));
    const dress = selection.filter(item => item.category === "Dresses");
    const tops = selection.filter(item => item.category === "Tops");
    const bottoms = selection.filter(item => item.category === "Bottoms");
    const layers = selection.filter(item => item.category === "Outerwear");
    const shoes = selection.filter(item => item.category === "Shoes");
    const accessories = selection.filter(item => ["Accessories", "Underwear", "Socks & hosiery", "Other"].includes(item.category));
    const bags = selection.filter(item => item.category === "Bags");
    const isDressLook = dress.length > 0;
    const complete = Boolean(isDressLook || (tops.length && bottoms.length));
    const listMarkup = availableItems.length ? availableItems.map(item => {
      const chosen = selectedBuilderIds.has(item.id);
      return `<button class="builder-wardrobe-item ${chosen ? "is-selected" : ""}" data-action="builder-toggle-item" data-item-id="${escapeHTML(item.id)}" aria-pressed="${chosen}" aria-label="${chosen ? "Remove" : "Add"} ${escapeHTML(item.name || item.category)} ${escapeHTML(item.category)} ${chosen ? "from" : "to"} outfit"><span class="builder-wardrobe-photo">${photoOf(item) ? `<img src="${photoOf(item)}" alt="" loading="lazy">` : `<span>${icon(categoryIcon(item.category))}</span>`}<i>${icon("check")}</i></span><span class="builder-wardrobe-copy"><strong>${escapeHTML(item.name || item.category)}</strong><small>${escapeHTML(item.type ? `${item.category} · ${item.type}` : item.category)}${item.color ? ` · ${escapeHTML(item.color)}` : ""}</small></span></button>`;
    }).join("") : `<div class="builder-empty-items"><span>${icon("hanger")}</span><strong>${state.items.length ? "No pieces in this filter" : "Your wardrobe is waiting"}</strong><small>${state.items.length ? "Try another category or change the wearer in Profile." : "Add your clothes, then build a look without uploading a selfie."}</small>${!state.items.length ? `<button class="button button-light" data-action="add-item">${icon("plus")} Add wardrobe pieces</button>` : ""}</div>`;
    const audienceLabel = activeWearerAudience() === "Everyone" ? "Shared wardrobe" : `${wearerLabel()} style`;
    const guidance = complete ? `${selection.length} ${selection.length === 1 ? "piece" : "pieces"} arranged · tap a piece to remove it` : isDressLook ? "One-piece look selected" : tops.length ? "Add bottoms to complete the look" : bottoms.length ? "Add a top to complete the look" : "Choose a top and bottom, or a dress";
    return `<section class="outfit-builder" aria-labelledby="outfit-builder-title"><div class="builder-heading"><div><p class="eyebrow">NO SELFIE NEEDED · YOUR WARDROBE</p><h2 id="outfit-builder-title">Build the whole look.</h2><p>Choose pieces you own and see them styled together on an outfit board. Works for adults and kids.</p></div><span class="builder-heading-mark">${icon("hanger")}</span></div><div class="builder-layout"><section class="builder-preview-panel" aria-label="Outfit board preview"><div class="builder-preview-head"><div><span class="builder-step">01 / YOUR OUTFIT BOARD</span><h3>${escapeHTML(audienceLabel)}</h3></div><button class="builder-clear" data-action="builder-clear" ${selection.length ? "" : "disabled"}>Clear pieces</button></div><div class="builder-canvas"><div class="builder-canvas-topline"><span>FITOUT · PERSONAL EDIT</span><span>${String(selection.length).padStart(2, "0")} PIECES</span></div><div class="builder-stage-grid ${isDressLook ? "has-dress" : ""}">${builderSlot(isDressLook ? "One-piece" : "Top", isDressLook ? dress : tops, isDressLook ? "builder-slot-dress" : "builder-slot-top")}${builderSlot("Layer", layers, "builder-slot-layer")}${isDressLook ? "" : builderSlot("Bottom", bottoms, "builder-slot-bottom")}${builderSlot("Shoes", shoes, "builder-slot-shoes")}${builderSlot("Accessories & basics", accessories, "builder-slot-accessories")}${builderSlot("Bag", bags, "builder-slot-bag")}</div><div class="builder-canvas-caption"><span>YOUR PIECES, TOGETHER</span><span>${escapeHTML(activeWearerAudience() === "Kids" ? "KIDS EDIT" : activeWearerAudience() === "Everyone" ? "SHARED EDIT" : `${wearerLabel().toUpperCase()} EDIT`)}</span></div></div><div class="builder-preview-foot"><span class="builder-status-dot ${complete ? "is-ready" : ""}"></span><small>${escapeHTML(guidance)}</small></div><div class="builder-actions"><button class="button button-primary" data-action="builder-save" ${complete ? "" : "disabled"}>${icon("heart")} Save this outfit</button><button class="button button-light" data-action="builder-plan" ${complete ? "" : "disabled"}>${icon("calendar")} Plan it</button><button class="button button-light" data-action="builder-save-image" ${complete ? "" : "disabled"}>${icon("download")} Save as image</button><button class="button button-light" data-action="builder-share-image" ${complete ? "" : "disabled"}>${icon("share")} Share outfit</button></div><p class="builder-note">This is a flat-lay styling preview made from your clothing photos, not an on-body try-on. Your photos stay in this browser.</p></section><section class="builder-picker" aria-label="Select clothes from your wardrobe"><div class="builder-picker-head"><div><span class="builder-step">02 / CHOOSE PIECES</span><h3>Your wardrobe</h3></div><span class="builder-count">${availableItems.length} available</span></div><div class="builder-category-row" role="group" aria-label="Filter wardrobe by category">${categories}</div>${typeFilter}<div class="builder-items-grid">${listMarkup}</div><div class="builder-picker-tip">${icon("info")} Set the wearer once in Profile; FITOUT uses that choice across your wardrobe.</div></section></div></section>`;
  }

  function renderTryOn() {
    const header = pageHeading("VIRTUAL TRY-ON", "Your personal fitting room.", "Build a look from your wardrobe and see your selections together in one place.");
    const profileItems = state.items.filter(itemIsForCurrentWearer);
    const categories = categoryNames().map(category => {
      const count = category === "All" ? profileItems.length : profileItems.filter(item => item.category === category).length;
      return `<button class="studio-category ${selectedTryOnCategory === category ? "is-active" : ""}" data-action="tryon-category" data-category="${escapeHTML(category)}" aria-pressed="${selectedTryOnCategory === category}"><span class="studio-category-icon">${icon(category === "All" ? "grid" : categoryIcon(category))}</span><span>${escapeHTML(category === "All" ? "All pieces" : category)}</span><small>${count}</small></button>`;
    }).join("");
    const categoryItems = profileItems.filter(item => selectedTryOnCategory === "All" || item.category === selectedTryOnCategory);
    const typeFilter = renderTypeFilter("tryon-type-filter", categoryItems, selectedTryOnType);
    let items = categoryItems.filter(item => !selectedTryOnType || item.type === selectedTryOnType);
    if (selectedTryOnShelf === "favourites") items = items.filter(item => item.favorite);
    if (selectedTryOnShelf === "selected") items = items.filter(item => selectedTryOnItems.has(item.id));
    const shelfTabs = [["wardrobe", "Wardrobe"], ["favourites", "Favourites"], ["selected", "Selected"]].map(([key, label]) => `<button class="studio-shelf-tab ${selectedTryOnShelf === key ? "is-active" : ""}" data-action="tryon-shelf" data-shelf="${key}" aria-pressed="${selectedTryOnShelf === key}">${label}${key === "selected" ? `<span>${selectedTryOnItems.size}</span>` : ""}</button>`).join("");
    const itemsMarkup = items.length ? items.map(item => `<button class="studio-garment ${selectedTryOnItems.has(item.id) ? "is-selected" : ""}" data-action="toggle-tryon-item" data-item-id="${escapeHTML(item.id)}" aria-pressed="${selectedTryOnItems.has(item.id)}" aria-label="${selectedTryOnItems.has(item.id) ? "Remove" : "Add"} ${escapeHTML(item.name || item.category)} to your look">${photoOf(item) ? `<img src="${photoOf(item)}" alt="" loading="lazy">` : `<span class="studio-garment-placeholder">${icon(categoryIcon(item.category))}</span>`}<span class="studio-garment-check">${icon("check")}</span><span class="studio-garment-name">${escapeHTML(item.name || item.category)}</span><small>${escapeHTML(item.type ? `${item.category} · ${item.type}` : item.category || "Other")}</small></button>`).join("") : state.items.length ? `<div class="studio-empty-shelf"><span>${icon(selectedTryOnShelf === "selected" ? "sparkles" : selectedTryOnShelf === "favourites" ? "heart" : "hanger")}</span><strong>${selectedTryOnShelf === "selected" ? "Choose pieces for your look" : selectedTryOnShelf === "favourites" ? "No favourites in this category yet" : `No ${escapeHTML(selectedTryOnCategory.toLowerCase())} yet`}</strong><small>${selectedTryOnShelf === "selected" ? "Tap a wardrobe piece to add it here." : "Add pieces to your wardrobe, then they will appear here."}</small>${selectedTryOnShelf !== "selected" ? `<button data-action="add-item">${icon("plus")} Add pieces</button>` : ""}</div>` : `<div class="studio-empty-shelf"><span>${icon("hanger")}</span><strong>Your wardrobe is waiting</strong><small>Add your own clothes first, then choose pieces for the fitting room.</small><button data-action="add-item">${icon("plus")} Add wardrobe pieces</button></div>`;
    const selectedItems = [...selectedTryOnItems].map(itemById).filter(Boolean);
    const photoStage = tryOnResultUrl ? `<img class="studio-model-photo studio-result-photo" src="${escapeHTML(tryOnResultUrl)}" alt="Realistic virtual try-on result">` : selectedSelfie ? `<img class="studio-model-photo" src="${selectedSelfie}" alt="Your selected full-body photo">` : `<div class="studio-model-placeholder"><svg viewBox="0 0 220 480" aria-hidden="true"><ellipse cx="111" cy="54" rx="37" ry="44"/><path d="M77 104c-25 10-42 29-48 59l-16 98c-2 13 17 20 22 7l22-75 7 92-22 154c-2 17 24 22 28 5l32-134 30 134c4 17 30 12 28-5l-20-154 8-92 22 75c5 13 24 6 22-7l-16-98c-6-30-23-49-48-59-14 16-37 16-51 0Z"/></svg><span class="studio-model-glow"></span><div><strong>Your fitting room is ready</strong><small>Add a full-body photo to bring yourself into the frame.</small><label class="studio-photo-button" for="selfie-file">${icon("upload")} Add your photo</label></div></div>`;
    const selectedTray = selectedItems.length ? `<div class="studio-selected-tray"><span>YOUR LOOK</span>${selectedItems.slice(0, 4).map(item => `<span class="studio-selected-thumb" title="${escapeHTML(item.name)}">${photoOf(item) ? `<img src="${photoOf(item)}" alt="">` : icon(categoryIcon(item.category))}</span>`).join("")}${selectedItems.length > 4 ? `<small>+${selectedItems.length - 4}</small>` : ""}</div>` : `<div class="studio-selected-tray is-empty"><span>YOUR LOOK</span><small>Select pieces from your wardrobe to style this look.</small></div>`;
    const readyPieces = selectedItems.filter(tryOnPhotoOf).length === selectedItems.length;
    const buttonHint = tryOnIsGenerating ? "Creating your realistic try-on… this can take a little while" : !selectedSelfie ? "Add a photo to get started" : !selectedItems.length ? "Choose at least one wardrobe piece" : !readyPieces ? "Re-add selected piece photos from this device to use try-on" : selectedItems.length > 5 ? "Choose up to five photographed pieces" : "Your look is ready to generate";
    return `${header}<section class="tryon-studio" aria-label="FITOUT virtual try-on studio"><div class="studio-topbar"><div class="studio-brand"><span class="studio-brand-mark">F</span><span><strong>FITOUT</strong><small>THE FITTING ROOM</small></span></div><span class="studio-status"><i></i> PERSONAL STYLE STUDIO</span><button class="studio-reset" data-action="reset-tryon">${icon("refresh")} Reset</button></div><div class="studio-workspace"><aside class="studio-selector"><div class="studio-panel-heading"><span>01 / EDIT</span><h2>Outfit selector</h2><p>Choose a category to explore.</p></div><nav class="studio-category-list" aria-label="Choose wardrobe category">${categories}</nav>${typeFilter}<div class="studio-selector-foot"><span class="studio-small-dot"></span> ${profileItems.length} pieces for ${escapeHTML(wearerLabel().toLowerCase())}</div></aside><section class="studio-figure" aria-label="Your fitting room preview"><div class="studio-figure-caption"><span>YOUR FITTING ROOM</span><span>${tryOnResultUrl ? "LOOK GENERATED" : selectedSelfie ? "PHOTO READY" : "PHOTO NEEDED"}</span></div><div class="studio-light-beam"></div><div class="studio-model-wrap">${photoStage}${selectedSelfie ? `<button class="studio-photo-remove" data-action="remove-selfie" aria-label="Remove your photo">${icon("close")}</button>` : ""}<label class="studio-photo-change ${selectedSelfie ? "is-visible" : ""}" for="selfie-file">${icon("upload")} ${selectedSelfie ? "Change photo" : "Upload photo"}</label><input class="visually-hidden" id="selfie-file" type="file" accept="image/*" capture="user" aria-label="Choose a full-body photo">${selectedTray}</div><div class="studio-figure-foot"><span>${icon("shield")} ${tryOnResultUrl ? "Temporary preview · only in this tab" : "Photo stays here until you approve"}</span><span>LOOK ${String(selectedItems.length || 1).padStart(2, "0")}</span></div></section><aside class="studio-wardrobe"><div class="studio-panel-heading studio-wardrobe-heading"><span>02 / SELECT</span><h2>Wardrobe preview <small>${items.length}</small></h2><p>Your clothes, styled your way.</p></div><nav class="studio-shelf-tabs" aria-label="Wardrobe preview filter">${shelfTabs}</nav><div class="studio-garment-grid">${itemsMarkup}</div><div class="studio-shelf-foot">${selectedTryOnItems.size} ${selectedTryOnItems.size === 1 ? "piece" : "pieces"} selected</div></aside></div><div class="studio-footer"><div class="studio-footer-note"><span class="studio-ready-dot ${selectedSelfie && selectedItems.length ? "is-ready" : ""}"></span><span>${escapeHTML(buttonHint)}</span></div><button class="studio-start" data-action="request-tryon" ${selectedSelfie && selectedItems.length && selectedItems.length <= 5 && readyPieces && !tryOnIsGenerating ? "" : "disabled"}>${icon("sparkles")} ${tryOnIsGenerating ? "Creating…" : "Generate look"}</button>${tryOnResultUrl ? `<button class="button button-light studio-result-download" data-action="save-tryon-result">${icon("download")} Save image · ${tryOnResultCredits} credits</button>` : ""}</div><p class="studio-provider-note">${icon("info")} ${!feedIntegrationStatus.available ? "Start FITOUT through its server to connect realistic try-on." : feedIntegrationStatus.tryOn?.configured ? "Realistic try-on is ready. Your photos leave this device only after you approve a generation." : "Add FASHN_API_KEY to the FITOUT server to enable realistic try-on."}</p></section>`;
  }

  const trendLooks = [
    { id: "look-soft-tailoring", title: "Soft tailoring, easy layers", category: "Soft tailoring", text: "Relaxed lines, a light layer and a little room to move.", image: "https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&w=900&q=82", link: "https://unsplash.com/s/photos/soft-tailoring-fashion" },
    { id: "look-weekend", title: "The unhurried weekend", category: "Weekend", text: "An everyday uniform with a softer, more personal feel.", image: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=900&q=82", link: "https://unsplash.com/s/photos/weekend-fashion-outfit" },
    { id: "look-city", title: "A city-day edit", category: "Street style", text: "Comfortable pieces with one detail that catches the eye.", image: "https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=900&q=82", link: "https://unsplash.com/s/photos/city-street-style-fashion" },
    { id: "look-light", title: "Light, natural textures", category: "For you", text: "Breathable shapes and grounded colours for warmer days.", image: "https://images.unsplash.com/photo-1539109136881-3be0616acf4b?auto=format&fit=crop&w=900&q=82", link: "https://unsplash.com/s/photos/summer-fashion-neutral" },
    { id: "look-classic", title: "A modern classic", category: "Soft tailoring", text: "A considered palette can make familiar pieces feel new.", image: "https://images.unsplash.com/photo-1551232864-3f0890e580d9?auto=format&fit=crop&w=900&q=82", link: "https://unsplash.com/s/photos/classic-womens-fashion" },
    { id: "look-color", title: "One colour, a new mood", category: "Street style", text: "Let one strong shade do the talking; keep the rest easy.", image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=900&q=82", link: "https://unsplash.com/s/photos/colorful-fashion-outfit" }
  ];

  function renderExplore() {
    const header = pageHeading("THE STYLE JOURNAL", "A little inspiration, thoughtfully found.", "Explore outfit ideas and save the details that feel like you.");
    const filters = ["For you", "Soft tailoring", "Street style", "Weekend"].map(value => `<button class="filter-pill ${exploreFilter === value ? "is-active" : ""}" data-action="explore-filter" data-filter="${escapeHTML(value)}">${escapeHTML(value)}</button>`).join("");
    const looks = trendLooks.filter(look => exploreFilter === "For you" || look.category === exploreFilter);
    const content = looks.map(look => {
      const saved = state.savedTrends.includes(look.id);
      return `<article class="trend-card"><div class="trend-image"><img src="${look.image}" alt="Editorial fashion inspiration for ${escapeHTML(look.title)}" loading="lazy"><span class="chip chip-gold trend-tag">${escapeHTML(look.category)}</span><button class="round-action trend-heart ${saved ? "is-saved" : ""}" data-action="save-trend" data-trend-id="${escapeHTML(look.id)}" aria-label="${saved ? "Remove saved" : "Save"} style inspiration">${icon("heart")}</button></div><div class="trend-copy"><h3>${escapeHTML(look.title)}</h3><p>${escapeHTML(look.text)}</p><div class="trend-meta"><span>Editorial image via Unsplash</span><a href="${look.link}" target="_blank" rel="noreferrer">View source ${icon("external")}</a></div></div></article>`;
    }).join("");
    return `${header}${renderFeedConnections()}${renderPinterestFeed()}${renderBrandProductFeed()}<section class="explore-hero"><div><p class="eyebrow">YOUR NEXT LITTLE IDEA</p><h2>Collect inspiration.<br>Make it your own.</h2><p>Save ideas here, then find a version that works with the clothes you actually own.</p></div></section><nav class="explore-tabs">${filters}</nav><div class="trend-grid">${content}</div><p class="source-note">Your connected Pinterest pins and approved retailer product feeds appear above. FITOUT uses authorized feeds and does not scrape brand websites.</p>`;
  }

  function renderFeedConnections() {
    const pinterest = feedIntegrationStatus.pinterest || {};
    const available = feedIntegrationStatus.available;
    const pinterestLabel = !feedIntegrationStatus.checked ? "Checking connection" : !available ? "Start the FITOUT server" : pinterest.connected ? "Connected" : pinterest.configured ? "Ready to connect" : "App setup needed";
    const pinterestButton = pinterest.connected
      ? `<button class="button button-light" data-action="refresh-connected-feeds">${icon("refresh")} Refresh</button><button class="section-link feed-disconnect" data-action="disconnect-pinterest">Disconnect</button>`
      : `<button class="button button-primary" data-action="connect-pinterest">${icon("compass")} Connect Pinterest</button>`;
    const brandCount = feedIntegrationStatus.brands?.names?.length || 0;
    const failedFeeds = brandFeedStatuses.filter(feed => !feed.connected);
    const brandLabel = !feedIntegrationStatus.checked ? "Checking connection" : !available ? "Start the FITOUT server" : brandCount ? `${brandCount} approved feed${brandCount === 1 ? "" : "s"} configured` : "Approved feed access needed";
    const errors = [feedLoadErrors.pinterest, feedLoadErrors.brands].filter(Boolean).map(message => `<p class="connected-feed-error">${icon("info")}${escapeHTML(message)}</p>`).join("");
    const failedNames = failedFeeds.map(feed => `${feed.brand}: ${feed.error}`).join(" · ");
    return `<section class="connected-feeds card"><div class="connected-feeds-heading"><div><p class="eyebrow">YOUR LIVE SOURCES</p><h2>Pinterest &amp; brand feeds</h2><p>Bring your saved Pinterest pins and approved retailer product catalogs into one style journal.</p></div><button class="icon-button feed-refresh-icon" data-action="refresh-connected-feeds" aria-label="Refresh connected feeds" title="Refresh feeds">${icon("refresh")}</button></div><div class="feed-source-grid"><article class="feed-source-card"><span class="feed-source-icon">${icon("compass")}</span><div class="feed-source-copy"><strong>Pinterest</strong><small>${escapeHTML(pinterestLabel)}</small></div><div class="feed-source-actions">${pinterestButton}</div></article><article class="feed-source-card"><span class="feed-source-icon">${icon("hanger")}</span><div class="feed-source-copy"><strong>Fashion brands</strong><small>${escapeHTML(failedNames || brandLabel)}</small></div><div class="feed-source-actions"><button class="button button-light" data-action="configure-brand-feeds">${icon("plus")} Feed setup</button></div></article></div>${errors}<p class="feed-source-note">Pinterest shows pins from the account you authorize. Retailer items come from publisher or affiliate feeds approved for your FITOUT site.</p></section>`;
  }

  function renderPinterestFeed() {
    if (!feedIntegrationStatus.pinterest?.connected) return "";
    const cards = pinterestFeedItems.slice(0, 12).map(pin => `<article class="trend-card connected-feed-card"><a class="trend-image connected-feed-image" href="${escapeHTML(pin.link)}" target="_blank" rel="noopener noreferrer"><img src="${escapeHTML(pin.image)}" alt="${escapeHTML(pin.title)}" loading="lazy"><span class="chip chip-gold trend-tag">PINTEREST</span><span class="brand-look-arrow" aria-hidden="true">↗</span></a><div class="trend-copy"><h3>${escapeHTML(pin.title)}</h3><p>${escapeHTML(pin.text)}</p><div class="trend-meta"><span>Saved pin</span><a href="${escapeHTML(pin.link)}" target="_blank" rel="noopener noreferrer">Open pin ${icon("external")}</a></div></div></article>`).join("");
    return `<section class="live-feed-section"><div class="section-title-row"><div><p class="eyebrow">YOUR CONNECTED PINTEREST</p><h2>Looks you have saved</h2></div></div>${cards ? `<div class="trend-grid">${cards}</div>` : `<div class="live-feed-empty">${feedLoadBusy ? "Loading your Pinterest pins…" : "No pins came through yet. Save a few fashion pins to your connected account, then refresh."}</div>`}</section>`;
  }

  function renderBrandProductFeed() {
    if (!feedIntegrationStatus.brands?.configured) return "";
    const cards = brandFeedItems.slice(0, 12).map(product => `<article class="trend-card connected-feed-card"><a class="trend-image connected-feed-image" href="${escapeHTML(product.link)}" target="_blank" rel="sponsored noopener noreferrer"><img src="${escapeHTML(product.image)}" alt="${escapeHTML(product.title)}" loading="lazy"><span class="chip chip-gold trend-tag">${escapeHTML(product.provider)}</span><span class="brand-look-arrow" aria-hidden="true">↗</span></a><div class="trend-copy"><h3>${escapeHTML(product.title)}</h3><p>${escapeHTML([product.category, product.price, product.availability].filter(Boolean).join(" · ") || product.text)}</p><div class="trend-meta"><span>Retailer product feed</span><a href="${escapeHTML(product.link)}" target="_blank" rel="sponsored noopener noreferrer">Shop ${icon("external")}</a></div></div></article>`).join("");
    return `<section class="live-feed-section"><div class="section-title-row"><div><p class="eyebrow">LIVE FROM YOUR RETAILER FEEDS</p><h2>Pieces to shop</h2></div></div>${cards ? `<div class="trend-grid">${cards}</div>` : `<div class="live-feed-empty">${feedLoadBusy ? "Loading approved brand feeds…" : escapeHTML(feedLoadErrors.brands || "Your connected feeds have no products to show right now.")}</div>`}</section>`;
  }

  async function loadConnectedFeeds(forceRefresh = false) {
    if (feedLoadBusy) return;
    feedLoadBusy = true;
    feedLoadErrors = { pinterest: "", brands: "" };
    try {
      const statusResponse = await fetch("/api/feeds/status", { cache: "no-store" });
      if (!statusResponse.ok) throw new Error("The feed service is not available. Run FITOUT with `node server.js` to connect feeds.");
      const status = await statusResponse.json();
      feedIntegrationStatus = { checked: true, ...status };
      const tasks = [];
      if (status.pinterest?.connected) tasks.push(fetch("/api/pinterest/pins", { cache: "no-store" }).then(async response => { const payload = await response.json(); if (!response.ok) throw new Error(payload.error || "Pinterest could not load pins."); pinterestFeedItems = Array.isArray(payload.items) ? payload.items : []; }).catch(error => { pinterestFeedItems = []; feedLoadErrors.pinterest = error.message; if (/reconnect/i.test(error.message)) feedIntegrationStatus.pinterest.connected = false; }));
      else pinterestFeedItems = [];
      if (status.brands?.configured) tasks.push(fetch(`/api/brands/products${forceRefresh ? "?refresh=1" : ""}`, { cache: "no-store" }).then(async response => { const payload = await response.json(); if (!response.ok) throw new Error(payload.error || "Brand feeds could not load."); brandFeedItems = Array.isArray(payload.items) ? payload.items : []; brandFeedStatuses = Array.isArray(payload.feeds) ? payload.feeds : []; }).catch(error => { brandFeedItems = []; brandFeedStatuses = []; feedLoadErrors.brands = error.message; }));
      else { brandFeedItems = []; brandFeedStatuses = []; }
      await Promise.all(tasks);
      if (feedIntegrationStatus.brands.configured && brandFeedStatuses.length && brandFeedStatuses.every(feed => !feed.connected)) feedLoadErrors.brands = "None of the configured brand feeds could be reached. Check the feed URLs and try again.";
    } catch (error) {
      feedIntegrationStatus = { checked: true, available: false, pinterest: { configured: false, connected: false }, brands: { configured: 0, names: [] }, tryOn: { configured: false, provider: "FASHN Agent" } };
      pinterestFeedItems = []; brandFeedItems = []; brandFeedStatuses = [];
      feedLoadErrors = { pinterest: "", brands: error.message };
    } finally {
      feedLoadBusy = false;
      syncChrome();
      if (["explore", "profile"].includes(view)) render();
    }
  }

  function openPinterestSetup() {
    const callbackUrl = feedIntegrationStatus.pinterest?.redirectUri || `${window.location.origin}/api/pinterest/callback`;
    const body = `<p>Connect an approved Pinterest developer app to import pins from the account you authorize. FITOUT asks only for board and pin read access.</p><ol class="feed-setup-steps"><li>Register FITOUT in the <a href="https://developers.pinterest.com/apps/" target="_blank" rel="noopener noreferrer">Pinterest developer portal</a> and request API access.</li><li>Add this exact redirect URL to the app: <code>${escapeHTML(callbackUrl)}</code>.</li><li>Copy <code>.env.example</code> to <code>.env</code>, add the app ID and secret, then restart FITOUT with <code>node server.js</code>.</li></ol><p class="field-hint">Keep the app secret in the local .env file. Do not paste it into FITOUT or a public chat.</p>`;
    showModal("Set up Pinterest", "Pinterest requires an approved developer app before a user can authorize FITOUT.", body, `<button class="button button-light" data-action="close-modal">Close</button><a class="button button-primary" href="https://developers.pinterest.com/apps/" target="_blank" rel="noopener noreferrer">Open developer portal ${icon("external")}</a>`);
  }

  function openBrandFeedSetup() {
    const body = `<p>Fashion retailers distribute product catalogs through approved publisher or affiliate programs. Add the HTTPS feed links you receive to <code>FITOUT_BRAND_FEEDS</code> in the local <code>.env</code> file, then restart the app.</p><div class="feed-format-note"><strong>Accepted formats</strong><span>CSV, JSON, RSS or XML</span><small>Map each feed’s product title, product link and image. Price, description, category and availability are shown when provided.</small></div><pre class="feed-config-example">FITOUT_BRAND_FEEDS=[{"brand":"Nike","format":"csv","url":"https://your-approved-feed-url"}]</pre><p class="field-hint">Use feed URLs issued by the brand or its publisher network. FITOUT does not scrape retailer websites.</p>`;
    showModal("Connect brand feeds", "Use product feeds you are authorized to display on FITOUT.", body, `<button class="button button-light" data-action="close-modal">Close</button><a class="button button-primary" href="https://www.nike.com/help/a/nike-affiliate-program/app" target="_blank" rel="noopener noreferrer">View a publisher program ${icon("external")}</a>`);
  }

  function renderPlanner() {
    const country = selectedEventCountry();
    const year = plannerMonth.getFullYear();
    const month = plannerMonth.getMonth();
    const eventYears = new Set([year, new Date(year, month + 1, 0).getFullYear(), new Date().getFullYear(), new Date().getFullYear() + 1]);
    eventYears.forEach(eventYear => ensurePublicHolidayData(eventYear, country));
    const countryOptions = eventCountryOptions.map(option => `<option value="${escapeHTML(option.name)}" ${option.name === country.name ? "selected" : ""}>${escapeHTML(option.name)}</option>`).join("");
    const actions = `<div class="planner-heading-actions"><label class="planner-country-picker"><span>EVENTS FOR</span><select id="planner-event-country" aria-label="Choose the country for calendar holidays">${countryOptions}</select></label><button class="button button-primary" data-action="plan-outfit">${icon("plus")} Plan an outfit</button></div>`;
    const heading = pageHeading("OUTFIT PLANNER", "Make a little room for getting dressed.", "Plan ahead for holidays, seasons and the days you care about.", actions);
    const first = new Date(year, month, 1);
    const offset = (first.getDay() + 6) % 7;
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    const daysInPrev = new Date(year, month, 0).getDate();
    const selectedPlans = state.plans.filter(plan => plan.date === selectedPlannerDate);
    const monthEvents = specialEventsBetween(new Date(year, month, 1), new Date(year, month + 1, 0), country);
    const eventMap = new Map();
    monthEvents.forEach(event => eventMap.set(event.date, [...(eventMap.get(event.date) || []), event]));
    const dayButtons = Array.from({ length: 42 }, (_, index) => {
      let number = index - offset + 1;
      let date = new Date(year, month, number);
      const outside = number < 1 || number > daysInMonth;
      if (number < 1) number = daysInPrev + number;
      if (number > daysInMonth) number -= daysInMonth;
      const dateKey = localDateKey(date);
      const planCount = state.plans.filter(plan => plan.date === dateKey).length;
      const dayEvents = eventMap.get(dateKey) || [];
      const dateText = outside ? "" : dateKey;
      const eventTitle = dayEvents.map(event => event.name).join(" · ");
      return `<button class="calendar-day ${outside ? "is-outside" : ""} ${isToday(dateKey) ? "is-today" : ""} ${selectedPlannerDate === dateKey ? "is-selected" : ""} ${planCount ? "has-plan" : ""} ${dayEvents.length ? "has-event" : ""}" data-action="select-planner-day" data-date="${dateText}" aria-label="${escapeHTML(`${shortDate(dateKey)}${eventTitle ? ` · ${eventTitle}` : ""}${planCount ? ` · ${planCount} planned looks` : ""}`)}" title="${escapeHTML(eventTitle)}" ${outside ? "disabled" : ""}><span>${number}</span>${dayEvents.length ? `<small class="calendar-event-label">${escapeHTML(dayEvents[0].shortName)}${dayEvents.length > 1 ? ` +${dayEvents.length - 1}` : ""}</small>` : ""}${planCount ? `<small class="calendar-plan-label">${planCount} look${planCount === 1 ? "" : "s"}</small>` : ""}</button>`;
    }).join("");
    const selectedEvents = specialEventsBetween(selectedPlannerDate, selectedPlannerDate, country);
    const plannedContent = selectedPlans.map(plan => `<article class="planner-event"><strong>${escapeHTML(plan.occasion)} · ${escapeHTML(plan.title || "Saved outfit")}</strong><p>${escapeHTML(plan.notes || "Your look is ready when you are.")}</p><button class="section-link" data-action="remove-plan" data-plan-id="${escapeHTML(plan.id)}">Remove plan</button></article>`).join("");
    const eventContent = selectedEvents.map(event => `<article class="planner-special-event"><span class="planner-event-tag">${event.type === "season" ? "SEASON NOTE" : "SPECIAL OCCASION"}</span><strong>${escapeHTML(event.name)}</strong><span class="planner-event-countdown">${escapeHTML(reminderDateLabel(daysUntilEvent(event.date)))} · ${escapeHTML(shortDate(event.date))}</span><p class="planner-event-cue-title">${escapeHTML(event.cue.headline)}</p><p>${escapeHTML(event.cue.pattern)}</p>${event.approximate ? `<small class="planner-approximate-note">Estimated lunar date; local moon-sighting announcements may move it by a day.</small>` : ""}<button class="section-link" data-action="plan-event-look" data-event-date="${escapeHTML(event.date)}">${icon("calendar")} Plan a look for this day</button></article>`).join("");
    const selectedContent = `${eventContent}${plannedContent}${!selectedEvents.length && !selectedPlans.length ? `<div class="planner-empty">Nothing planned for ${escapeHTML(shortDate(selectedPlannerDate))}. Add a saved look for the day.</div>` : ""}`;
    const upcoming = [...state.plans].filter(plan => plan.date >= localDateKey(new Date())).sort((a, b) => a.date.localeCompare(b.date)).slice(0, 5);
    const upcomingContent = upcoming.length ? upcoming.map(plan => `<article class="mini-plan"><span class="plan-date"><strong>${new Date(`${plan.date}T12:00:00`).getDate()}</strong><small>${new Date(`${plan.date}T12:00:00`).toLocaleDateString(undefined, { month: "short" })}</small></span><span class="mini-plan-copy"><strong>${escapeHTML(plan.occasion)}</strong><small>${escapeHTML(plan.title || "Saved look")}</small></span></article>`).join("") : `<p class="empty-inline">You have no looks planned yet.</p>`;
    const nextEvents = specialEventsBetween(localDateKey(new Date()), shiftDateKey(localDateKey(new Date()), 45), country).slice(0, 6);
    const eventList = nextEvents.length ? nextEvents.map(event => `<button class="planner-upcoming-event" data-action="open-special-event" data-event-date="${escapeHTML(event.date)}"><span class="planner-upcoming-date"><strong>${new Date(`${event.date}T12:00:00`).getDate()}</strong><small>${new Date(`${event.date}T12:00:00`).toLocaleDateString(undefined, { month: "short" })}</small></span><span><strong>${escapeHTML(event.name)}</strong><small>${escapeHTML(reminderDateLabel(daysUntilEvent(event.date)))} · ${escapeHTML(event.cue.headline)}</small></span><span class="planner-upcoming-arrow">${icon("arrow")}</span></button>`).join("") : `<p class="empty-inline">No special occasions coming up in this date range.</p>`;
    return `${heading}<div class="planner-calendar-note">${icon("info")} Global celebrations are included; local public holidays appear when available. Seasonal markers use meteorological month starts; official lunar dates replace estimates when available.</div><div class="planner-layout"><section class="card planner-calendar"><header class="calendar-head"><h2>${escapeHTML(monthLabel(plannerMonth))}</h2><div class="calendar-arrows"><button data-action="planner-prev" aria-label="Previous month">‹</button><button data-action="planner-next" aria-label="Next month">›</button></div></header><div class="calendar-grid">${["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].map(day => `<span class="calendar-weekday">${day}</span>`).join("")}${dayButtons}</div><div class="calendar-legend"><span><i class="calendar-legend-event"></i> Special event</span><span><i class="calendar-legend-plan"></i> Planned outfit</span></div></section><div class="planner-side"><section class="card planner-day-card"><p class="eyebrow">SELECTED DAY</p><h2 class="planner-day-title">${escapeHTML(shortDate(selectedPlannerDate))}</h2>${selectedContent}<button class="button button-light" data-action="plan-outfit" data-date="${escapeHTML(selectedPlannerDate)}">${icon("plus")} Add an outfit</button></section><section class="card planner-events-card"><div class="section-title-row"><div><p class="eyebrow">COMING UP</p><h2>Occasions to style for</h2></div></div><div class="planner-upcoming-events">${eventList}</div></section><section class="card card-pad"><div class="section-title-row"><div><p class="eyebrow">YOUR PLANS</p><h2>Next outfits</h2></div></div>${upcomingContent}</section></div></div>`;
  }

  function renderSaved() {
    const heading = pageHeading("YOUR COLLECTION", "Looks worth coming back to.", "Save combinations from your own wardrobe and keep your favourites close.", `<button class="button button-light" data-view="stylist">${icon("sparkles")} Find a new look</button>`);
    const wishlistContent = state.wishlist.length ? `<div class="wishlist-grid">${[...state.wishlist].sort((a, b) => b.createdAt - a.createdAt).map(wishlistCard).join("")}</div>` : `<div class="wishlist-empty"><span>${icon("heart")}</span><div><strong>Your wishlist is ready.</strong><p>Add an outfit you want to buy, scan its QR code, and set a date for FITOUT to remind you.</p></div></div>`;
    const wishlistSection = `<section class="wishlist-section"><div class="section-title-row"><div><p class="eyebrow">YOUR SHOPPING LIST</p><h2>Wishlist <span class="wishlist-count">${state.wishlist.length}</span></h2></div><button class="button button-light" data-action="add-wishlist-item">${icon("plus")} Add an item</button></div>${wishlistContent}</section>`;
    const content = state.outfits.length ? `<div class="saved-grid">${[...state.outfits].sort((a, b) => b.createdAt - a.createdAt).map(outfit => outfitCard(outfit)).join("")}</div>` : `<section class="card wardrobe-empty"><span class="empty-illustration">${icon("heart")}</span><h2>Your saved looks will live here.</h2><p>Use the stylist to create combinations from your wardrobe, then save the ones you love.</p><button class="button button-primary" data-view="stylist">${icon("sparkles")} Find your first look</button></section>`;
    const inspirations = state.savedTrends.length ? `<section style="margin-top:24px"><div class="section-title-row"><div><p class="eyebrow">STYLE NOTES</p><h2>Inspiration you saved</h2></div><button class="section-link" data-view="explore">Explore more ${icon("arrow")}</button></div><div class="trend-grid">${trendLooks.filter(look => state.savedTrends.includes(look.id)).map(look => `<article class="trend-card"><div class="trend-image"><img src="${look.image}" alt="${escapeHTML(look.title)}" loading="lazy"><button class="round-action trend-heart is-saved" data-action="save-trend" data-trend-id="${escapeHTML(look.id)}" aria-label="Remove saved inspiration">${icon("heart")}</button></div><div class="trend-copy"><h3>${escapeHTML(look.title)}</h3><p>${escapeHTML(look.text)}</p><div class="trend-meta"><span>Unsplash</span><a href="${look.link}" target="_blank" rel="noreferrer">View source ${icon("external")}</a></div></div></article>`).join("")}</div></section>` : "";
    return `${heading}${wishlistSection}${content}${inspirations}`;
  }

  function selectedEventCountry() {
    const selected = eventCountryOptions.find(country => country.name === state.settings.eventCountry);
    if (selected) return selected;
    return eventCountryOptions.find(country => country.name === state.settings.country) || eventCountryOptions[0];
  }

  function eventDateKey(year, monthIndex, day) {
    return `${year}-${String(monthIndex + 1).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
  }

  function shiftDateKey(dateKey, amount) {
    const date = new Date(`${dateKey}T12:00:00`);
    date.setDate(date.getDate() + amount);
    return localDateKey(date);
  }

  function daysUntilEvent(dateKey, todayKey = localDateKey(new Date())) {
    return Math.round((new Date(`${dateKey}T12:00:00`) - new Date(`${todayKey}T12:00:00`)) / 86400000);
  }

  function easterSunday(year) {
    const a = year % 19;
    const b = Math.floor(year / 100);
    const c = year % 100;
    const d = Math.floor(b / 4);
    const e = b % 4;
    const f = Math.floor((b + 8) / 25);
    const g = Math.floor((b - f + 1) / 3);
    const h = (19 * a + b - d - g + 15) % 30;
    const i = Math.floor(c / 4);
    const k = c % 4;
    const l = (32 + 2 * e + 2 * i - h - k) % 7;
    const m = Math.floor((a + 11 * h + 22 * l) / 451);
    const month = Math.floor((h + l - 7 * m + 114) / 31) - 1;
    const day = ((h + l - 7 * m + 114) % 31) + 1;
    return eventDateKey(year, month, day);
  }

  function findCalendarDate(year, calendar, targetMonth, targetDay) {
    try {
      const formatter = new Intl.DateTimeFormat(`en-u-ca-${calendar}-nu-latn`, { calendar, month: "numeric", day: "numeric", timeZone: "UTC" });
      const resolved = formatter.resolvedOptions().calendar;
      if (!resolved.includes(calendar)) return "";
      const start = Date.UTC(year, 0, 1, 12);
      const end = Date.UTC(year + 1, 0, 1, 12);
      for (let stamp = start; stamp < end; stamp += 86400000) {
        const date = new Date(stamp);
        const parts = formatter.formatToParts(date);
        const month = Number(parts.find(part => part.type === "month")?.value);
        const day = Number(parts.find(part => part.type === "day")?.value);
        if (month === targetMonth && day === targetDay) return eventDateKey(year, date.getUTCMonth(), date.getUTCDate());
      }
    } catch { /* Unsupported calendar data falls back to the locally cached holiday list. */ }
    return "";
  }

  function occasionCue(name, hemisphere = "global") {
    const value = String(name || "").toLowerCase();
    if (/valentine/.test(value)) return { headline: "A little romance, your way", pattern: "Try burgundy, blush or a small floral detail with a comfortable, confident base." };
    if (/eid|ramadan/.test(value)) return { headline: "A polished celebration edit", pattern: "Try an elegant modest silhouette, rich colour and a considered embroidered or geometric detail." };
    if (/christmas/.test(value)) return { headline: "Festive layers with texture", pattern: "Try deep red, evergreen, tartan or a soft knit, balanced with one clean neutral." };
    if (/new year|year's eve/.test(value)) return { headline: "A fresh start, dressed up", pattern: /eve/i.test(value) ? "Try black with a metallic accent, satin or a little shimmer for the evening." : "Try a crisp light layer, relaxed tailoring and one fresh colour or pattern." };
    if (/thanksgiving/.test(value)) return { headline: "Warm, easy occasion dressing", pattern: "Try rust, olive or cream with a soft check, knit texture or a comfortable tailored layer." };
    if (/easter/.test(value)) return { headline: "A bright spring celebration", pattern: "Try soft pastels, a floral print or a light layer that still feels like you." };
    if (/halloween/.test(value)) return { headline: "Playful statement dressing", pattern: "Try a bold colour, graphic print or creative layer that you can wear beyond the event." };
    if (/lunar new year/.test(value)) return { headline: "A festive colour story", pattern: "Try red, gold or a meaningful print with a neat, comfortable silhouette." };
    if (/pride/.test(value)) return { headline: "Colour with your own point of view", pattern: "Try a rainbow detail, expressive print or one bright accent with a favourite everyday piece." };
    if (/earth day/.test(value)) return { headline: "Nature-led colour and texture", pattern: "Try earth tones, botanical prints or a well-loved piece you enjoy wearing again." };
    if (/season|summer|winter|spring|autumn|fall/.test(value)) return { headline: "Dress for the season around you", pattern: hemisphere === "global" ? "Use your local weather as the cue: lighter fabrics and florals in warm months, knits and layers in cool months." : "Refresh the outfit with seasonal fabrics, practical layers and a pattern that suits the weather." };
    return { headline: "Make the occasion feel like yours", pattern: "Choose one colour or pattern that feels meaningful, then build a comfortable outfit around it." };
  }

  function createSpecialEvent(id, name, date, options = {}) {
    return { id, name, date, shortName: options.shortName || name, type: options.type || "occasion", approximate: Boolean(options.approximate), country: options.country || "", cue: occasionCue(name, options.hemisphere || "global") };
  }

  function eventHemisphereForCode(code) {
    const south = new Set(["AO", "AR", "AU", "BO", "BR", "BW", "CL", "LS", "MG", "MW", "MZ", "NA", "NZ", "PY", "SZ", "UY", "ZA", "ZM", "ZW"]);
    const tropical = new Set(["BN", "CD", "CG", "CO", "CR", "EC", "GA", "GH", "GF", "GT", "GY", "HN", "ID", "KE", "KH", "LA", "LK", "MY", "NG", "NI", "PA", "PH", "RW", "SG", "SR", "SV", "TH", "TL", "TZ", "UG", "VE", "VN"]);
    if (south.has(code)) return "south";
    if (tropical.has(code)) return "tropical";
    return "north";
  }

  function ensureEventCountryOptions() {
    if (eventCountryListLoading) return;
    eventCountryListLoading = true;
    fetch("https://nagerholidays.com/api/v4/Countries/Available", { headers: { Accept: "application/json" } })
      .then(response => { if (!response.ok) throw new Error("Country list unavailable"); return response.json(); })
      .then(countries => {
        if (!Array.isArray(countries)) return;
        const known = new Map(fallbackEventCountryOptions.map(country => [country.code, country.hemisphere]));
        const available = countries.filter(country => /^[A-Z]{2}$/.test(country.countryCode || "") && country.name).map(country => ({ name: String(country.name), code: country.countryCode, hemisphere: known.get(country.countryCode) || eventHemisphereForCode(country.countryCode) }));
        if (!available.length) return;
        const merged = new Map(fallbackEventCountryOptions.filter(country => country.code).map(country => [country.code, country]));
        available.forEach(country => { if (!merged.has(country.code)) merged.set(country.code, country); });
        eventCountryOptions = [fallbackEventCountryOptions[0], ...[...merged.values()].sort((a, b) => a.name.localeCompare(b.name))];
        state.calendarCountryOptions = eventCountryOptions.filter(country => country.code);
        persist();
        if (view === "planner") render();
      })
      .catch(() => {})
      .finally(() => { eventCountryListLoading = false; });
  }

  function builtInEventsForYear(year, country = selectedEventCountry()) {
    const cacheKey = `${country.code || "global"}|${country.name}|${country.hemisphere}|${year}`;
    if (builtInEventCache.has(cacheKey)) return builtInEventCache.get(cacheKey);
    const events = [
      createSpecialEvent("new-year-day", "New Year's Day", eventDateKey(year, 0, 1), { shortName: "New Year's Day" }),
      createSpecialEvent("valentines-day", "Valentine's Day", eventDateKey(year, 1, 14)),
      createSpecialEvent("easter-sunday", "Easter Sunday", easterSunday(year)),
      createSpecialEvent("earth-day", "Earth Day", eventDateKey(year, 3, 22)),
      createSpecialEvent("pride-month", "Pride Month begins", eventDateKey(year, 5, 1), { shortName: "Pride Month" }),
      createSpecialEvent("halloween", "Halloween", eventDateKey(year, 9, 31)),
      createSpecialEvent("christmas-eve", "Christmas Eve", eventDateKey(year, 11, 24)),
      createSpecialEvent("christmas-day", "Christmas Day", eventDateKey(year, 11, 25)),
      createSpecialEvent("new-years-eve", "New Year's Eve", eventDateKey(year, 11, 31))
    ];
    const ramadan = findCalendarDate(year, "islamic-umalqura", 9, 1) || findCalendarDate(year, "islamic-civil", 9, 1);
    const fitr = findCalendarDate(year, "islamic-umalqura", 10, 1) || findCalendarDate(year, "islamic-civil", 10, 1);
    const adha = findCalendarDate(year, "islamic-umalqura", 12, 10) || findCalendarDate(year, "islamic-civil", 12, 10);
    if (ramadan) events.push(createSpecialEvent("ramadan-begins", "Ramadan begins · estimated", ramadan, { shortName: "Ramadan begins", approximate: true }));
    if (fitr) events.push(createSpecialEvent("eid-al-fitr", "Eid al-Fitr · estimated", fitr, { shortName: "Eid al-Fitr", approximate: true }));
    if (adha) events.push(createSpecialEvent("eid-al-adha", "Eid al-Adha · estimated", adha, { shortName: "Eid al-Adha", approximate: true }));
    const lunarNewYear = findCalendarDate(year, "chinese", 1, 1);
    if (lunarNewYear) events.push(createSpecialEvent("lunar-new-year", "Lunar New Year", lunarNewYear));

    const isGlobal = country.name === "Global";
    if (isGlobal || country.name === "United States") {
      const thanksgiving = nthWeekdayOfMonth(year, 10, 4, 4);
      events.push(createSpecialEvent("thanksgiving-us", isGlobal ? "Thanksgiving · United States" : "Thanksgiving", eventDateKey(year, 10, thanksgiving), { shortName: isGlobal ? "Thanksgiving · US" : "Thanksgiving", country: "United States" }));
    }
    if (isGlobal || country.name === "Canada") {
      const thanksgiving = nthWeekdayOfMonth(year, 9, 1, 2);
      events.push(createSpecialEvent("thanksgiving-ca", isGlobal ? "Thanksgiving · Canada" : "Thanksgiving", eventDateKey(year, 9, thanksgiving), { shortName: isGlobal ? "Thanksgiving · CA" : "Thanksgiving", country: "Canada" }));
    }

    if (country.hemisphere === "global") {
      [
        [2, "Spring in the North · Autumn in the South"], [5, "Summer in the North · Winter in the South"],
        [8, "Autumn in the North · Spring in the South"], [11, "Winter in the North · Summer in the South"]
      ].forEach(([month, name]) => events.push(createSpecialEvent(`season-${month}`, name, eventDateKey(year, month, 1), { shortName: "Season change", type: "season", hemisphere: "global" })));
    } else if (country.hemisphere !== "tropical") {
      const seasonNames = country.hemisphere === "south"
        ? [[2, "Autumn begins"], [5, "Winter begins"], [8, "Spring begins"], [11, "Summer begins"]]
        : [[2, "Spring begins"], [5, "Summer begins"], [8, "Autumn begins"], [11, "Winter begins"]];
      seasonNames.forEach(([month, name]) => events.push(createSpecialEvent(`season-${month}`, name, eventDateKey(year, month, 1), { shortName: name, type: "season", hemisphere: country.hemisphere })));
    }
    builtInEventCache.set(cacheKey, events);
    if (builtInEventCache.size > 24) builtInEventCache.delete(builtInEventCache.keys().next().value);
    return events;
  }

  function nthWeekdayOfMonth(year, month, weekday, occurrence) {
    const firstWeekday = new Date(year, month, 1).getDay();
    return 1 + ((weekday - firstWeekday + 7) % 7) + (occurrence - 1) * 7;
  }

  function ensurePublicHolidayData(year, country = selectedEventCountry()) {
    if (!country.code) return;
    const cacheKey = `${country.code}-${year}`;
    const cached = state.calendarHolidayCache?.[cacheKey];
    if (cached && Date.now() - Number(cached.fetchedAt || 0) < 30 * 86400000) return;
    if (holidayFetches.has(cacheKey)) return;
    holidayFetches.add(cacheKey);
    fetch(`https://nagerholidays.com/api/v4/Holidays/${country.code}/${year}`, { headers: { Accept: "application/json" } })
      .then(response => { if (!response.ok) throw new Error("Holiday calendar unavailable"); return response.json(); })
      .then(holidays => {
        if (!Array.isArray(holidays)) return;
        const events = holidays.filter(holiday => /^\d{4}-\d{2}-\d{2}$/.test(holiday.date || "") && holiday.name && (holiday.nationalHoliday || holiday.holidayTypes?.includes("Public"))).map((holiday, index) => createSpecialEvent(`official-${country.code}-${holiday.date}-${index}`, holiday.name, holiday.date, { shortName: holiday.name, country: country.name }));
        state.calendarHolidayCache = { ...(state.calendarHolidayCache || {}), [cacheKey]: { fetchedAt: Date.now(), events } };
        persist();
        checkSpecialEventNotifications();
        if (view === "planner") render();
        else syncChrome();
        if (!( $("#notification-popover")?.hidden ?? true)) updateNotificationPopover();
      })
      .catch(() => {})
      .finally(() => holidayFetches.delete(cacheKey));
  }

  function specialEventsForYear(year, country = selectedEventCountry()) {
    const cached = country.code ? state.calendarHolidayCache?.[`${country.code}-${year}`]?.events || [] : [];
    const officialEidNames = cached.map(event => String(event.name || "").toLowerCase());
    const builtIn = builtInEventsForYear(year, country).filter(event => {
      if (!event.approximate || !/eid al-(?:fitr|adha)/i.test(event.name)) return true;
      const eidType = /fitr/i.test(event.name) ? /fitr|fitra|fast breaking/i : /adha|sacrifice/i;
      return !officialEidNames.some(name => eidType.test(name));
    });
    const curatedPatterns = /christmas|new.?year|valentine|thanksgiving|easter|eid|ramadan|halloween|lunar new year|pride month|earth day/i;
    const additions = cached.filter(event => !builtIn.some(item => item.date === event.date && curatedPatterns.test(item.name)));
    const merged = [...builtIn, ...additions];
    const seen = new Set();
    return merged.filter(event => {
      const key = `${event.date}|${String(event.name).toLowerCase().replace(/\bday\b/g, "").replace(/\(.*?\)/g, "").trim()}`;
      if (seen.has(key)) return false;
      seen.add(key);
      return true;
    }).sort((a, b) => a.date.localeCompare(b.date) || a.name.localeCompare(b.name));
  }

  function specialEventsBetween(start, end, country = selectedEventCountry()) {
    const startKey = typeof start === "string" ? start : localDateKey(start);
    const endKey = typeof end === "string" ? end : localDateKey(end);
    const firstYear = Number(startKey.slice(0, 4));
    const lastYear = Number(endKey.slice(0, 4));
    const events = [];
    for (let year = firstYear; year <= lastYear; year += 1) {
      events.push(...specialEventsForYear(year, country).filter(event => event.date >= startKey && event.date <= endKey));
    }
    return events.sort((a, b) => a.date.localeCompare(b.date) || a.name.localeCompare(b.name));
  }

  function upcomingSpecialEventReminders(today = new Date()) {
    const startKey = localDateKey(today);
    const endKey = shiftDateKey(startKey, 7);
    return specialEventsBetween(startKey, endKey).map(event => ({ ...event, daysUntil: daysUntilEvent(event.date, startKey) }));
  }

  function reminderDateLabel(days) {
    if (days <= 0) return "Today";
    if (days === 1) return "Tomorrow";
    if (days === 2) return "In 2 days";
    if (days === 7) return "In one week";
    return `In ${days} days`;
  }

  function checkSpecialEventNotifications() {
    if (!("Notification" in window) || Notification.permission !== "granted") return;
    const reminders = upcomingSpecialEventReminders();
    const sent = new Set(state.settings.eventReminderLog || []);
    reminders.forEach(event => {
      const stages = [];
      if (event.daysUntil >= 3 && event.daysUntil <= 7) stages.push({ key: "week", label: event.daysUntil === 7 ? "One week away" : `Coming up · ${reminderDateLabel(event.daysUntil)}` });
      if (event.daysUntil >= 0 && event.daysUntil <= 2) stages.push({ key: "two-days", label: event.daysUntil === 2 ? "In two days" : reminderDateLabel(event.daysUntil) });
      stages.forEach(stage => {
        const reminderKey = `${event.id}|${event.date}|${stage.key}`;
        if (sent.has(reminderKey)) return;
        try {
          const notification = new Notification(`${event.name} · ${stage.label}`, { body: `${event.cue.headline}. ${event.cue.pattern}`, tag: reminderKey, icon: "./assets/fitout-mark.svg" });
          notification.onclick = () => {
            window.focus();
            selectedPlannerDate = event.date;
            plannerMonth = new Date(`${event.date}T12:00:00`);
            setView("planner");
            notification.close?.();
          };
          sent.add(reminderKey);
        } catch { /* Keep the in-app reminder available if browser notifications cannot open. */ }
      });
    });
    state.settings.eventReminderLog = [...sent].slice(-100);
    persist();
  }

  function checkWishlistPurchaseReminders() {
    const today = localDateKey(new Date());
    let changed = false;
    state.wishlist.forEach(item => {
      if (!item.reminderEnabled || !item.purchaseDate || item.purchaseDate > today || item.remindedFor === item.purchaseDate) return;
      const reminder = { id: uid(), wishlistId: item.id, name: item.name, purchaseDate: item.purchaseDate, createdAt: Date.now(), read: false };
      state.wishlistReminders = [reminder, ...(state.wishlistReminders || [])].slice(0, 30);
      item.remindedFor = item.purchaseDate;
      changed = true;
      if (window.isSecureContext && "Notification" in window && Notification.permission === "granted") {
        try {
          const notification = new Notification(`Time to buy ${item.name}`, { body: `${item.brand ? `${item.brand} · ` : ""}Your wishlist purchase reminder is due today.`, tag: `fitout-purchase-${item.id}-${item.purchaseDate}`, icon: "./assets/fitout-mark.svg" });
          notification.onclick = () => {
            window.focus();
            reminder.read = true;
            persist(false);
            setView("saved");
            notification.close?.();
          };
        } catch { /* In-app reminders remain available if browser alerts cannot open. */ }
      }
      if (!document.hidden) showToast(`Purchase reminder: time to buy ${item.name}.`);
    });
    if (!changed) return;
    persist(false);
    syncChrome();
    const popover = $("#notification-popover");
    if (popover && !popover.hidden) updateNotificationPopover();
  }

  function renderProfileBase() {
    const settings = state.settings;
    const heading = pageHeading("YOUR STYLE SPACE", "A little more you, in every detail.", "Set the preferences FITOUT can use when matching clothes and planning outfits.");
    return `${heading}<div class="profile-layout"><form class="card profile-card" id="profile-form"><div class="profile-header"><span class="profile-large-avatar">${escapeHTML(initials(settings.name || "FITOUT"))}</span><div><h2>${escapeHTML(settings.name || "Your style space")}</h2><p>Personal style space · saved on this device</p></div></div><div class="profile-preference-grid"><div class="field"><label for="profile-name">Your name (optional)</label><input id="profile-name" name="name" value="${escapeHTML(settings.name)}" maxlength="60" placeholder="Leave blank for a neutral greeting"></div><div class="field"><label for="profile-location">Home city (optional)</label><input id="profile-location" name="location" value="${escapeHTML(settings.location)}" maxlength="100" placeholder="City or town"></div><div class="field"><label for="profile-style">Style mood</label><select id="profile-style" name="style">${["Relaxed polish", "Classic and understated", "Playful and expressive", "Minimal and modern", "Comfort first", "Street style", "Traditional mix"].map(value => `<option ${settings.style === value ? "selected" : ""}>${escapeHTML(value)}</option>`).join("")}</select></div><div class="field"><label for="profile-colors">Colours you reach for</label><input id="profile-colors" name="colors" value="${escapeHTML(settings.colors)}" maxlength="100" placeholder="Neutrals, earth tones"></div><div class="field"><label for="profile-unit">Temperature units</label><select id="profile-unit" name="temperatureUnit"><option value="C" ${settings.temperatureUnit === "C" ? "selected" : ""}>Celsius</option><option value="F" ${settings.temperatureUnit === "F" ? "selected" : ""}>Fahrenheit</option></select></div><div class="field"><label>Preferred categories</label><input value="All fashion categories" disabled aria-label="All fashion categories are supported"></div></div><button class="button button-primary" type="submit">${icon("check")} Save my preferences</button></form><aside><section class="profile-note"><p class="eyebrow">A NOTE ON YOUR DATA</p><h3>Your wardrobe stays yours.</h3><p>Wardrobe photos and profile preferences are stored in this browser on this device. They are not sent to a FITOUT account service in this build. Your try-on photo stays in this tab until you approve generation. An approved request sends the person and garment images to FASHN for processing; input photos are removed after the run, and generated output may remain on its CDN for up to three days.</p><div class="privacy-list"><div class="privacy-row"><span><strong>Clear wardrobe and settings</strong><small>Remove your saved items from this browser.</small></span><button class="button button-danger" data-action="clear-data">Clear</button></div><div class="privacy-row"><span><strong>Export your data</strong><small>Download a copy of your local FITOUT information.</small></span><button class="icon-button" data-action="export-data" aria-label="Export your data">${icon("download")}</button></div></div></section><section class="card card-pad" style="margin-top:14px"><p class="eyebrow">CONNECTED SERVICES</p><h2 style="margin:0 0 13px;font:500 19px var(--font-editorial)">What is live today</h2><div class="mini-plan-list"><div class="mini-plan"><span class="stat-icon">${icon("cloud")}</span><span class="mini-plan-copy"><strong>Weather forecast</strong><small>Open-Meteo · city search, no account key</small></span><span class="chip chip-olive">${state.weather ? "Active" : "Ready"}</span></div><div class="mini-plan"><span class="stat-icon">${icon("sparkles")}</span><span class="mini-plan-copy"><strong>Wardrobe matching</strong><small>Runs in this browser using your own items</small></span><span class="chip chip-olive">Active</span></div><div class="mini-plan"><span class="stat-icon">${icon("tryon")}</span><span class="mini-plan-copy"><strong>Realistic virtual try-on</strong><small>${!feedIntegrationStatus.available ? "Start the FITOUT server" : feedIntegrationStatus.tryOn?.configured ? "FASHN Agent · opt-in image processing" : "Needs FASHN_API_KEY on the server"}</small></span><span class="chip ${feedIntegrationStatus.available && feedIntegrationStatus.tryOn?.configured ? "chip-olive" : "chip-gold"}">${!feedIntegrationStatus.available ? "Offline" : feedIntegrationStatus.tryOn?.configured ? "Ready" : "Setup needed"}</span></div><div class="mini-plan"><span class="stat-icon">${icon("compass")}</span><span class="mini-plan-copy"><strong>Pinterest and brand feeds</strong><small>${!feedIntegrationStatus.available ? "Start the FITOUT server" : feedIntegrationStatus.pinterest?.connected ? "Your Pinterest · " + (feedIntegrationStatus.brands?.names?.length || 0) + " brand feeds" : feedIntegrationStatus.pinterest?.configured || feedIntegrationStatus.brands?.names?.length ? "Content access is ready to connect" : "Needs approved content access"}</small></span><span class="chip ${feedIntegrationStatus.available && (feedIntegrationStatus.pinterest?.connected || feedIntegrationStatus.brands?.names?.length) ? "chip-olive" : "chip-gold"}">${!feedIntegrationStatus.available ? "Offline" : feedIntegrationStatus.pinterest?.connected ? "Connected" : feedIntegrationStatus.brands?.names?.length ? "Feeds ready" : "Setup needed"}</span></div></div></section><section class="card card-pad" style="margin-top:14px"><p class="eyebrow">TAKE FITOUT WITH YOU</p><h2 style="margin:0 0 7px;font:500 19px var(--font-editorial)">Install this app</h2><p style="margin:0 0 13px;color:#898b81;font-size:10px;line-height:1.6">Add FITOUT to your home screen for a focused, app-like experience.</p><button class="button button-light" data-action="install-app">${icon("download")} Install FITOUT</button></section></aside></div>`;
  }

  function measurementForDisplay(value, unit) {
    const centimeters = Number(value);
    if (!Number.isFinite(centimeters) || centimeters <= 0) return "";
    const displayValue = centimeters / (unit === "in" ? 2.54 : 1);
    return String(Number(displayValue.toFixed(1)));
  }

  function sizeTextField(name, label, value, placeholder) {
    return `<div class="field"><label for="size-${escapeHTML(name)}">${escapeHTML(label)}</label><input id="size-${escapeHTML(name)}" name="${escapeHTML(name)}" value="${escapeHTML(value || "")}" maxlength="32" placeholder="${escapeHTML(placeholder)}"></div>`;
  }

  function sizeMeasurementField(name, label, value, unit) {
    return `<div class="field"><label for="size-${escapeHTML(name)}">${escapeHTML(label)} <span class="size-unit-label">(${escapeHTML(unit)})</span></label><input id="size-${escapeHTML(name)}" name="${escapeHTML(name)}" data-size-measurement inputmode="decimal" type="number" min="1" max="300" step="0.1" value="${escapeHTML(measurementForDisplay(value, unit))}" placeholder="Optional"></div>`;
  }

  function renderProfile() {
    const settings = state.settings;
    const sizes = state.settings.sizes || defaultState().settings.sizes;
    const unit = sizes.unit === "in" ? "in" : "cm";
    const avatar = safeURL(settings.avatar);
    const profileInitials = escapeHTML(initials(settings.name || "FITOUT"));
    const oldHeader = `<div class="profile-header"><span class="profile-large-avatar">${profileInitials}</span><div><h2>${escapeHTML(settings.name || "Your style space")}</h2><p>Personal style space · saved on this device</p></div></div>`;
    const newHeader = `<div class="profile-header"><span class="profile-large-avatar">${avatar ? `<img src="${escapeHTML(avatar)}" alt="">` : profileInitials}</span><div class="profile-identity"><h2>${escapeHTML(settings.name || "Your style space")}</h2><p>Personal style space · saved on this device</p></div><div class="profile-photo-controls"><label class="button button-light profile-photo-label" id="profile-photo-label" for="profile-photo-file">${icon("upload")} ${avatar ? "Change profile photo" : "Add profile photo"}</label><input class="visually-hidden" id="profile-photo-file" type="file" accept="image/jpeg,image/png,image/webp" aria-label="Upload profile photo"><button class="button button-light profile-photo-remove" id="remove-profile-photo" data-action="remove-profile-photo" type="button" ${avatar ? "" : "hidden"}>Remove photo</button><small>Photo stays on this device.</small></div></div>`;
    const selectedStyles = new Set(Array.isArray(settings.preferredStyles) ? settings.preferredStyles : []);
    const styleChoices = STYLE_CATEGORIES.map(style => `<label class="profile-style-chip"><input type="checkbox" name="preferredStyles" value="${escapeHTML(style)}" ${selectedStyles.has(style) ? "checked" : ""}><span>${escapeHTML(style)}</span></label>`).join("");
    const customStyles = Array.isArray(settings.customStyles) ? settings.customStyles.join(", ") : "";
    const oldPreferredCategories = `<div class="field"><label>Preferred categories</label><input value="All fashion categories" disabled aria-label="All fashion categories are supported"></div>`;
    const wearerChoice = `<div class="field"><label for="profile-wearer">Who are you dressing for?</label><select id="profile-wearer" name="wearerAudience">${[["Everyone", "Everyone / shared wardrobe"], ["Men", "Man"], ["Women", "Woman"], ["Kids", "Kids"]].map(([value, label]) => `<option value="${value}" ${settings.wearerAudience === value ? "selected" : ""}>${label}</option>`).join("")}</select><small class="field-hint">FITOUT uses this choice for your wardrobe and outfit suggestions. You can change it anytime.</small></div>`;
    const preferredCategories = `<div class="field profile-style-field"><span class="profile-style-label">Preferred categories of dress</span><p class="profile-style-hint">Choose all the styles you like. Leave them unchecked if you are open to everything.</p><div class="profile-style-choices">${styleChoices}</div><label for="profile-custom-styles">Add your own style categories</label><input id="profile-custom-styles" name="customStyles" value="${escapeHTML(customStyles)}" maxlength="500" placeholder="e.g. Afro streetwear, dark academia"><small class="field-hint">Separate multiple styles with commas.</small></div>`;
    const profileMarkup = renderProfileBase().replace(oldHeader, newHeader).replace(oldPreferredCategories, `${wearerChoice}${preferredCategories}`);
    const content = `<section class="size-profile-card card"><div class="size-profile-heading"><div><p class="eyebrow">FIT NOTES · ALWAYS EDITABLE</p><h2>My sizes</h2><p>Save the sizes you usually shop for. Update them whenever your fit changes.</p></div><span class="size-profile-icon">${icon("ruler")}</span></div><form id="size-profile-form"><div class="size-unit-row"><div class="field"><label for="size-unit">Measurement unit</label><select id="size-unit" name="unit" data-current-unit="${escapeHTML(unit)}"><option value="cm" ${unit === "cm" ? "selected" : ""}>Centimetres (cm)</option><option value="in" ${unit === "in" ? "selected" : ""}>Inches (in)</option></select></div><p class="size-private-note">All size details are optional and stay saved in this browser. You can change them here at any time.</p></div><div class="size-profile-section"><div class="size-section-heading"><h3>Clothing and shoes</h3><span>Use the size label you shop with</span></div><div class="size-profile-grid">${sizeTextField("top", "Top size", sizes.top, "e.g. M, UK 12, EU 40")}${sizeTextField("bottom", "Bottom size", sizes.bottom, "e.g. W32 / L30, EU 40")}${sizeTextField("dress", "Dress / one-piece size", sizes.dress, "e.g. UK 12 or Medium")}${sizeTextField("bra", "Bra size (optional)", sizes.bra, "e.g. 34C or 75C")}<div class="field"><label for="size-shoe">Shoe size</label><div class="size-shoe-fields"><input id="size-shoe" name="shoe" value="${escapeHTML(sizes.shoe || "")}" maxlength="16" placeholder="e.g. 8 or 41"><select name="shoeSystem" aria-label="Shoe size system"><option value="" ${!sizes.shoeSystem ? "selected" : ""}>System</option>${["US", "UK", "EU"].map(system => `<option value="${system}" ${sizes.shoeSystem === system ? "selected" : ""}>${system}</option>`).join("")}</select></div></div>${sizeTextField("belt", "Waist / belt size", sizes.belt, "e.g. W32, 81 cm, or size M")}</div></div><div class="size-profile-section"><div class="size-section-heading"><h3>Accessories and measurements</h3><span data-size-unit-note>Measured in ${escapeHTML(unit)} unless stated</span></div><div class="size-profile-grid">${sizeTextField("eyewear", "Eyeglasses frame size", sizes.eyewear, "e.g. 52–18–140 mm")}${sizeMeasurementField("wristCm", "Wrist circumference · watch or band", sizes.wristCm, unit)}${sizeMeasurementField("headCm", "Head circumference · cap size", sizes.headCm, unit)}${sizeMeasurementField("waistCm", "Waist circumference · belt fit", sizes.waistCm, unit)}${sizeMeasurementField("inseamCm", "Inseam length", sizes.inseamCm, unit)}${sizeMeasurementField("neckCm", "Neck circumference", sizes.neckCm, unit)}${sizeTextField("ring", "Ring size", sizes.ring, "e.g. US 7 or UK N")}</div></div><div class="size-profile-footer"><span class="field-hint">Sizing varies by brand. These notes are a handy reference, not a fit guarantee.</span><button class="button button-primary" type="submit">${icon("check")} Save my sizes</button></div></form></section>`;
    return `${profileMarkup}${content}`;
  }

  function stopQrScanner() {
    if (qrScanFrame !== null) cancelAnimationFrame(qrScanFrame);
    qrScanFrame = null;
    if (qrCameraStream) qrCameraStream.getTracks().forEach(track => track.stop());
    qrCameraStream = null;
  }

  function openQrScanner() {
    const body = `<div class="qr-scan-shell"><div class="qr-camera-stage"><video id="qr-scan-video" autoplay playsinline muted></video><span class="qr-scan-frame" aria-hidden="true"></span><canvas id="qr-scan-canvas" hidden></canvas></div><p class="qr-scan-status" id="qr-scan-status" role="status">Center the clothing QR code in the frame.</p><label class="upload-zone qr-photo-upload" for="qr-image-file">${icon("upload")}<strong>Scan a QR photo instead</strong><small>Choose an image from this device</small><input id="qr-image-file" type="file" accept="image/*" capture="environment"></label><div class="field qr-manual-entry"><label for="qr-pasted-text">Or paste the code contents</label><textarea id="qr-pasted-text" maxlength="2000" placeholder="Paste the product link or QR text here"></textarea><button class="button button-light" type="button" data-action="use-pasted-qr">Read code</button></div></div>`;
    showModal("Scan a clothing QR code", "Read the product details and add the piece to your wardrobe or wishlist.", body, `<button class="button button-light" type="button" data-action="close-modal">Close scanner</button>`);
    const status = $("#qr-scan-status");
    if (typeof window.jsQR !== "function") {
      if (status) status.textContent = "The QR reader did not load. You can still paste the code contents below.";
      return;
    }
    if (!navigator.mediaDevices?.getUserMedia) {
      if (status) status.textContent = "Camera scanning is unavailable in this window. Choose a QR photo or paste the code contents instead.";
      return;
    }
    if (!window.isSecureContext) {
      if (status) status.textContent = "Camera access needs a secure app window. Choose a QR photo or paste the code contents instead.";
      return;
    }
    navigator.mediaDevices.getUserMedia({ video: { facingMode: { ideal: "environment" } }, audio: false })
      .then(stream => {
        if (!$("#qr-scan-video")) { stream.getTracks().forEach(track => track.stop()); return; }
        qrCameraStream = stream;
        const video = $("#qr-scan-video");
        video.srcObject = stream;
        return video.play();
      })
      .then(() => { if (qrCameraStream) { qrLastFrameTime = 0; qrScanFrame = requestAnimationFrame(scanQrVideoFrame); } })
      .catch(() => { stopQrScanner(); const currentStatus = $("#qr-scan-status"); if (currentStatus) currentStatus.textContent = "Camera access was unavailable. Choose a QR photo or paste the code contents instead."; });
  }

  function scanQrVideoFrame(time) {
    const video = $("#qr-scan-video");
    const canvas = $("#qr-scan-canvas");
    if (!qrCameraStream || !video || !canvas) return;
    if (video.readyState >= 2 && video.videoWidth > 0 && time - qrLastFrameTime > 180) {
      qrLastFrameTime = time;
      const scale = Math.min(1, 900 / video.videoWidth);
      canvas.width = Math.max(1, Math.round(video.videoWidth * scale));
      canvas.height = Math.max(1, Math.round(video.videoHeight * scale));
      const context = canvas.getContext("2d", { willReadFrequently: true });
      context.drawImage(video, 0, 0, canvas.width, canvas.height);
      const pixels = context.getImageData(0, 0, canvas.width, canvas.height);
      const decoded = window.jsQR(pixels.data, pixels.width, pixels.height, { inversionAttempts: "attemptBoth" });
      if (decoded?.data) { processScannedQr(decoded.data); return; }
    }
    qrScanFrame = requestAnimationFrame(scanQrVideoFrame);
  }

  async function scanQrPhoto(file) {
    if (!file) return;
    if (!window.jsQR) { showToast("The QR reader did not load. Paste the code contents instead."); return; }
    let source;
    try {
      if (typeof createImageBitmap === "function") {
        try { source = { image: await createImageBitmap(file), close() { this.image.close?.(); } }; } catch { /* Use an image element on browsers without ImageBitmap decoding. */ }
      }
      if (!source) {
        const url = URL.createObjectURL(file);
        let image;
        try {
          image = await new Promise((resolve, reject) => {
            const element = new Image();
            element.onload = () => resolve(element);
            element.onerror = () => reject(new Error("Could not open that QR image."));
            element.src = url;
          });
        } catch (error) { URL.revokeObjectURL(url); throw error; }
        source = { image, close: () => URL.revokeObjectURL(url) };
      }
      const bitmap = source.image;
      const scale = Math.min(1, 1400 / Math.max(bitmap.width, bitmap.height));
      const canvas = document.createElement("canvas");
      canvas.width = Math.max(1, Math.round(bitmap.width * scale));
      canvas.height = Math.max(1, Math.round(bitmap.height * scale));
      const context = canvas.getContext("2d", { willReadFrequently: true });
      context.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
      source.close();
      const pixels = context.getImageData(0, 0, canvas.width, canvas.height);
      const decoded = window.jsQR(pixels.data, pixels.width, pixels.height, { inversionAttempts: "attemptBoth" });
      if (decoded?.data) processScannedQr(decoded.data);
      else showToast("No readable QR code found in that image. Try a clearer photo.");
    } catch {
      showToast("Could not read that QR image. Try a JPG, PNG or WEBP photo.");
    }
  }

  function inferProductCategory(text) {
    const value = String(text || "").toLowerCase();
    if (/dress|gown|jumpsuit|romper|abaya|kaftan/.test(value)) return "Dresses";
    if (/shoe|sneaker|boot|heel|sandal|loafer|slipper/.test(value)) return "Shoes";
    if (/bag|backpack|handbag|tote|clutch|wallet/.test(value)) return "Bags";
    if (/jean|trouser|pant|short|skirt|legging|jogger|chino|palazzo/.test(value)) return "Bottoms";
    if (/jacket|coat|blazer|cardigan|outerwear/.test(value)) return "Outerwear";
    if (/bra|boxer|brief|underwear|shapewear/.test(value)) return "Underwear";
    if (/sock|hosiery|tights|stocking/.test(value)) return "Socks & hosiery";
    if (/shirt|blouse|hoodie|sweater|polo|top|tee|t-shirt/.test(value)) return "Tops";
    if (/belt|scarf|hat|cap|watch|jewelry|jewellery|necklace|earring|cufflink|tie|accessor/.test(value)) return "Accessories";
    return "Other";
  }

  function qrProductDetails(rawValue) {
    const raw = String(rawValue || "").trim().slice(0, 2000);
    let data = {};
    try {
      const parsed = JSON.parse(raw);
      data = parsed && typeof parsed === "object" ? { ...parsed, ...(parsed.product && typeof parsed.product === "object" ? parsed.product : {}) } : {};
    } catch { /* Most retail QR codes contain a product URL or plain text. */ }
    const field = (...keys) => {
      for (const key of keys) {
        const found = Object.entries(data).find(([name]) => name.toLowerCase() === key.toLowerCase())?.[1];
        if (found !== undefined && found !== null && typeof found !== "object" && String(found).trim()) return String(found).trim();
      }
      return "";
    };
    const url = safeProductURL(field("productUrl", "url", "link")) || safeProductURL(raw);
    const urlObject = url ? new URL(url) : null;
    const query = urlObject?.searchParams;
    const queryValue = (...keys) => keys.map(key => query?.get(key)).find(value => value && value.trim()) || "";
    let urlName = "";
    if (urlObject) {
      const segment = urlObject.pathname.split("/").filter(Boolean).at(-1) || "";
      if (segment && !/^\d{6,}$/.test(segment)) { try { urlName = decodeURIComponent(segment); } catch { urlName = segment; } urlName = urlName.replace(/\.(html?|aspx?)$/i, "").replace(/[-_]+/g, " ").replace(/\b\w/g, letter => letter.toUpperCase()); }
    }
    const textFields = {};
    raw.split(/[\n;|]+/).forEach(part => {
      const match = part.match(/^\s*(name|title|product|brand|category|type|color|colour|size|price|sku|url)\s*:\s*(.+)$/i);
      if (match) textFields[match[1].toLowerCase()] = match[2].trim();
    });
    const readText = (...keys) => keys.map(key => textFields[key]).find(Boolean) || "";
    const name = field("name", "title", "productName", "productTitle", "description", "product") || queryValue("name", "title", "product") || readText("name", "title", "product") || urlName || (urlObject ? "Clothing item" : raw.replace(/\s+/g, " ").slice(0, 72)) || "Scanned clothing item";
    const brand = field("brand", "manufacturer", "vendor") || queryValue("brand") || readText("brand") || (urlObject ? urlObject.hostname.replace(/^www\./i, "").split(".")[0].replace(/[-_]+/g, " ").replace(/\b\w/g, letter => letter.toUpperCase()) : "");
    const categoryText = field("category", "garmentCategory") || queryValue("category") || readText("category");
    const category = CATEGORIES.find(value => value.toLowerCase() === categoryText.toLowerCase()) || inferProductCategory(`${categoryText} ${name}`);
    const type = field("type", "garmentType") || readText("type") || "";
    const typeIsBuiltIn = (CATEGORY_TYPES[category] || []).some(value => value.toLowerCase() === type.toLowerCase());
    return {
      name: name.slice(0, 80),
      brand: brand.slice(0, 60),
      category,
      type: typeIsBuiltIn ? type : "",
      customType: type && !typeIsBuiltIn ? type.slice(0, 40) : "",
      color: (field("color", "colour") || queryValue("color", "colour") || readText("color", "colour")).slice(0, 40),
      size: (field("size", "sizeName") || queryValue("size") || readText("size")).slice(0, 32),
      price: (field("price", "amount") || queryValue("price") || readText("price")).slice(0, 32),
      productUrl: url || safeProductURL(readText("url")),
        notes: field("sku", "gtin", "barcode", "id") || readText("sku") || (urlObject && /^\/01\/(\d{8,14})(?:\/|$)/.test(urlObject.pathname) ? `GTIN: ${urlObject.pathname.match(/^\/01\/(\d{8,14})/)[1]}` : !url ? `QR contents: ${raw}` : "")
    };
  }

  function processScannedQr(rawValue) {
    stopQrScanner();
    openWishlistEditor(qrProductDetails(rawValue), "scan");
  }

  function openWishlistEditor(product = {}, mode = "add") {
    const isEdit = mode === "edit";
    const category = CATEGORIES.includes(product.category) ? product.category : "Other";
    const builtInType = (CATEGORY_TYPES[category] || []).includes(product.type) ? product.type : "";
    const customType = product.customType || (product.type && !builtInType ? product.type : "");
    const image = safeURL(product.image);
    const reminderMinDate = product.purchaseDate && product.purchaseDate < localDateKey(new Date()) ? product.purchaseDate : localDateKey(new Date());
    const body = `<form id="wishlist-form" data-wishlist-id="${escapeHTML(product.id || "")}"><div class="wishlist-photo-field">${image ? `<img src="${escapeHTML(image)}" alt="Current wishlist photo">` : `<span>${icon("hanger")}</span>`}<label class="upload-zone" for="wishlist-photo-file">${icon("upload")}<strong>Add a reference photo (optional)</strong><small>JPG, PNG or WEBP</small><input id="wishlist-photo-file" type="file" accept="image/jpeg,image/png,image/webp"></label></div><div class="field"><label for="wishlist-name">Product or outfit name</label><input id="wishlist-name" name="name" value="${escapeHTML(product.name || "")}" maxlength="80" placeholder="e.g. Navy linen suit" required></div><div class="profile-preference-grid"><div class="field"><label for="wishlist-brand">Brand</label><input id="wishlist-brand" name="brand" value="${escapeHTML(product.brand || "")}" maxlength="60" placeholder="e.g. Levi's"></div><div class="field"><label for="wishlist-category">Category</label><select id="wishlist-category" name="category" data-item-category>${categoryOptionsFor(category)}</select></div><div class="field"><label for="wishlist-type">Piece type</label><select id="wishlist-type" name="type" data-item-type>${categoryTypeOptions(category, builtInType)}</select><input name="customType" value="${escapeHTML(customType)}" aria-label="Enter another piece type" maxlength="40" placeholder="Or enter another piece type"></div><div class="field"><label for="wishlist-color">Colour</label><input id="wishlist-color" name="color" value="${escapeHTML(product.color || "")}" maxlength="40" placeholder="e.g. forest green"></div><div class="field"><label for="wishlist-size">Size</label><input id="wishlist-size" name="size" value="${escapeHTML(product.size || "")}" maxlength="32" placeholder="Optional size"></div><div class="field"><label for="wishlist-price">Price (optional)</label><input id="wishlist-price" name="price" value="${escapeHTML(product.price || "")}" maxlength="32" placeholder="e.g. ₦45,000"></div></div><div class="field"><label for="wishlist-product-url">Product link (optional)</label><input id="wishlist-product-url" name="productUrl" type="url" value="${escapeHTML(product.productUrl || "")}" maxlength="500" placeholder="https://brand.com/product"></div><div class="wishlist-reminder-fields"><div class="field"><label for="wishlist-purchase-date">Remind me to buy it on</label><input id="wishlist-purchase-date" name="purchaseDate" type="date" min="${escapeHTML(reminderMinDate)}" value="${escapeHTML(product.purchaseDate || "")}"></div><label class="wishlist-reminder-toggle"><input type="checkbox" name="reminderEnabled" value="true" ${product.reminderEnabled === false ? "" : "checked"}><span>Send me a reminder on that date</span></label></div><div class="field"><label for="wishlist-notes">Notes (optional)</label><textarea id="wishlist-notes" name="notes" maxlength="500" placeholder="Why you want it, or details from the clothing QR code">${escapeHTML(product.notes || "")}</textarea></div><p class="field-hint">Reminders appear in FITOUT while it is open. Browser notifications are sent when allowed by your device.</p></form>`;
    const footer = mode === "scan"
      ? `<button class="button button-light" type="button" data-action="close-modal">Cancel</button><button class="button button-light" type="submit" form="wishlist-form" name="destination" value="wishlist">${icon("heart")} Add to wishlist</button><button class="button button-primary" type="submit" form="wishlist-form" name="destination" value="wardrobe">${icon("plus")} Add to wardrobe</button>`
      : isEdit
        ? `<button class="button button-danger" type="button" data-action="wishlist-remove" data-wishlist-id="${escapeHTML(product.id || "")}">${icon("trash")} Remove</button><button class="button button-light" type="submit" form="wishlist-form" name="destination" value="wardrobe">${icon("hanger")} Bought · add to wardrobe</button><button class="button button-primary" type="submit" form="wishlist-form" name="destination" value="update">${icon("check")} Save changes</button>`
        : `<button class="button button-light" type="button" data-action="close-modal">Cancel</button><button class="button button-primary" type="submit" form="wishlist-form" name="destination" value="wishlist">${icon("heart")} Add to wishlist</button>`;
    showModal(mode === "scan" ? "Product found" : isEdit ? "Edit wishlist item" : "Add to wishlist", mode === "scan" ? "Check the details, add your own information, then choose where to save it." : isEdit ? "Update product details or the purchase reminder whenever you need." : "Save an outfit you want to buy and choose when FITOUT should remind you.", body, footer);
  }

  function wishlistCard(item) {
    const image = safeURL(item.image);
    const dateLabel = item.purchaseDate ? `Reminder ${escapeHTML(shortDate(item.purchaseDate))}` : "No purchase reminder set";
    const productLink = safeProductURL(item.productUrl);
    return `<article class="wishlist-card"><div class="wishlist-card-image">${image ? `<img src="${escapeHTML(image)}" alt="${escapeHTML(item.name)}">` : `<span>${icon(categoryIcon(item.category))}</span>`}</div><div class="wishlist-card-body"><p class="eyebrow">${escapeHTML([item.brand, item.category].filter(Boolean).join(" · ") || "WISHLIST")}</p><h3>${escapeHTML(item.name)}</h3><p class="wishlist-card-meta">${escapeHTML([item.type, item.color, item.size, item.price].filter(Boolean).join(" · ") || "Add details to remember what you want")}</p><p class="wishlist-reminder-label">${icon("bell")} ${dateLabel}${item.reminderEnabled && item.purchaseDate ? " · alert on" : ""}</p><div class="wishlist-card-actions"><button class="button button-light" data-action="wishlist-edit" data-wishlist-id="${escapeHTML(item.id)}">${icon("edit")} Edit</button><button class="button button-primary" data-action="wishlist-to-wardrobe" data-wishlist-id="${escapeHTML(item.id)}">${icon("hanger")} Add to wardrobe</button>${productLink ? `<a class="button button-light" href="${escapeHTML(productLink)}" target="_blank" rel="noopener noreferrer">${icon("external")} Shop</a>` : ""}</div></div></article>`;
  }

  function moveWishlistToWardrobe(wishlistId) {
    const wishlistItem = state.wishlist.find(item => item.id === wishlistId);
    if (!wishlistItem) return;
    if (state.items.length >= 80) { showToast("FITOUT supports up to 80 saved pieces in this browser."); return; }
    const notes = [wishlistItem.notes, wishlistItem.brand ? `Brand: ${wishlistItem.brand}` : "", wishlistItem.size ? `Size: ${wishlistItem.size}` : "", wishlistItem.price ? `Saved price: ${wishlistItem.price}` : ""].filter(Boolean).join(" · ");
    state.items = [{ id: uid(), name: wishlistItem.name, category: wishlistItem.category, type: wishlistItem.type, audience: activeWearerAudience(), color: wishlistItem.color, image: safeURL(wishlistItem.image), notes, occasions: [], favorite: false, createdAt: Date.now(), brand: wishlistItem.brand, productUrl: wishlistItem.productUrl, size: wishlistItem.size }, ...state.items];
    state.wishlist = state.wishlist.filter(item => item.id !== wishlistId);
    state.wishlistReminders = state.wishlistReminders.filter(reminder => reminder.wishlistId !== wishlistId);
    persist(false); render(); showToast("Added to your wardrobe.");
  }

  function openAddItemsModal() {
    editingItemId = null;
    pendingFiles = [];
    clearPendingPreviews();
    const body = `<form id="add-items-form"><div class="field"><label for="garment-files">Photos of your fashion pieces</label><label class="upload-zone" for="garment-files">${icon("upload")}<strong>Choose photos from this device</strong><small>JPG, PNG or WEBP · add several pieces at once</small><input id="garment-files" name="files" type="file" accept="image/jpeg,image/png,image/webp" multiple required></label><p class="photo-capture-tip">For a true-to-life closet, use a clear photo in soft daylight against a simple background.</p><div class="upload-preview-row" id="upload-previews"></div><p class="modal-alert">Images are resized in your browser and saved on this device. Add only pieces you own so recommendations reflect your real wardrobe.</p></div><div class="field"><label for="item-name">Name or short description</label><input id="item-name" name="name" maxlength="70" placeholder="e.g. Soft white linen shirt"></div><div class="profile-preference-grid"><div class="field"><label for="item-category">Category</label><select id="item-category" name="category" data-item-category>${categoryOptions}</select></div><div class="field"><label for="item-type">Piece type</label><select id="item-type" name="type" data-item-type>${categoryTypeOptions("Tops")}</select><input name="customType" aria-label="Enter another piece type" maxlength="40" placeholder="Or enter another piece type"><small class="field-hint">Choose a type or add your own, such as shirt, jeans, cufflinks, scarf or watch.</small></div><div class="field"><label for="item-color">Main colour</label><input id="item-color" name="color" maxlength="30" placeholder="e.g. cream, navy, denim"></div></div><p class="field-hint profile-audience-hint">Piece audience follows your profile: <strong>${escapeHTML(wearerLabel())}</strong>. Change it anytime under Profile.</p><div class="field"><label for="item-occasions">Good for (optional)</label><input id="item-occasions" name="occasions" list="occasion-list" maxlength="100" placeholder="Everyday, work, travel"><datalist id="occasion-list">${OCCASIONS.map(value => `<option value="${escapeHTML(value)}"></option>`).join("")}</datalist><span class="field-hint">Separate several occasions with commas. This helps match the item to your plans.</span></div><div class="field"><label for="item-notes">Comfort or fit notes (optional)</label><input id="item-notes" name="notes" maxlength="100" placeholder="e.g. breathable cotton, water-resistant"></div></form>`;
    showModal("Add to your wardrobe", "Start with real pieces you already have.", body, `<span class="field-hint">Your photos stay on this device.</span><button class="button button-primary" form="add-items-form" type="submit">${icon("plus")} Add to wardrobe</button>`);
  }

  function clearPendingPreviews() {
    pendingPreviews.forEach(url => URL.revokeObjectURL(url));
    pendingPreviews = [];
  }

  function openEditItemModal(id) {
    const item = itemById(id);
    if (!item) return;
    editingItemId = id;
    pendingFiles = [];
    clearPendingPreviews();
    const image = photoOf(item) ? `<div class="upload-preview-row"><img src="${photoOf(item)}" alt="Current ${escapeHTML(item.name)} photo"></div>` : "";
    const body = `<form id="edit-item-form" data-item-id="${escapeHTML(id)}">${image}<div class="field"><label for="edit-item-photo">Replace photo (optional)</label><label class="upload-zone" style="min-height:90px" for="edit-item-photo">${icon("upload")}<strong>Choose a new photo</strong><small>JPG, PNG or WEBP</small><input id="edit-item-photo" name="file" type="file" accept="image/jpeg,image/png,image/webp"></label><div class="upload-preview-row" id="upload-previews"></div></div><div class="field"><label for="edit-item-name">Name or short description</label><input id="edit-item-name" name="name" value="${escapeHTML(item.name)}" maxlength="70" required></div><div class="profile-preference-grid"><div class="field"><label for="edit-item-category">Category</label><select id="edit-item-category" name="category" data-item-category>${categoryOptionsFor(item.category || "Other")}</select></div><div class="field"><label for="edit-item-type">Piece type</label><select id="edit-item-type" name="type" data-item-type>${categoryTypeOptions(item.category || "Other", (CATEGORY_TYPES[item.category || "Other"] || []).includes(item.type) ? item.type : "")}</select><input name="customType" aria-label="Enter another piece type" value="${escapeHTML(item.type && !(CATEGORY_TYPES[item.category || "Other"] || []).includes(item.type) ? item.type : "")}" maxlength="40" placeholder="Or enter another piece type"></div><div class="field"><label for="edit-item-color">Main colour</label><input id="edit-item-color" name="color" value="${escapeHTML(item.color || "")}" maxlength="30"></div></div><div class="field"><label for="edit-item-occasions">Good for (optional)</label><input id="edit-item-occasions" name="occasions" value="${escapeHTML((item.occasions || []).join(", "))}" maxlength="100" placeholder="Everyday, work, travel"></div><div class="field"><label for="edit-item-notes">Comfort or fit notes (optional)</label><input id="edit-item-notes" name="notes" value="${escapeHTML(item.notes || "")}" maxlength="100" placeholder="e.g. breathable cotton"></div></form>`;
    showModal("Edit wardrobe piece", "Keep the details true to how you wear it.", body, `<button class="button button-danger" type="button" data-action="delete-item" data-item-id="${escapeHTML(id)}">${icon("trash")} Remove piece</button><button class="button button-primary" form="edit-item-form" type="submit">${icon("check")} Save changes</button>`);
  }

  function openWeatherModal() {
    const body = `<form id="weather-form"><div class="field"><label for="weather-city">City or town</label><input id="weather-city" name="city" value="${escapeHTML(state.weather?.place || state.settings.location || "")}" placeholder="e.g. Lagos, London, Toronto" maxlength="100" required autocomplete="off"><span class="field-hint">FITOUT looks up a forecast when you submit. It does not request your device location.</span></div><div id="weather-status" class="modal-alert" role="status"></div></form>`;
    showModal("Dress for your weather", "Choose a city to add today's forecast to outfit matches.", body, `<span class="field-hint">Forecast by Open-Meteo</span><button class="button button-primary" form="weather-form" type="submit">${icon("search")} Find forecast</button>`);
  }

  function openPlanModal(dateValue = selectedPlannerDate, outfitId = "") {
    if (currentMatch && !state.outfits.some(outfit => outfit.id === currentMatch.id)) {
      state.outfits.unshift(currentMatch);
      persist();
    }
    if (!state.outfits.length) {
      const saveAction = currentMatch ? `<button class="button button-primary" data-action="save-current-and-plan">${icon("heart")} Save this look and continue</button>` : `<button class="button button-primary" data-view="stylist">${icon("sparkles")} Create a look first</button>`;
      showModal("One look at a time", "Save a wardrobe match first, then attach it to a day.", `<p class="modal-alert">The outfit planner uses combinations built from pieces you added yourself.</p>`, saveAction);
      return;
    }
    const options = state.outfits.map(outfit => `<option value="${escapeHTML(outfit.id)}" ${(outfitId === outfit.id || (!outfitId && outfit.id === currentMatch?.id)) ? "selected" : ""}>${escapeHTML(outfit.title)} · ${escapeHTML(outfit.occasion)}</option>`).join("");
    const body = `<form id="plan-form"><div class="field"><label for="plan-date">Date</label><input id="plan-date" name="date" type="date" value="${escapeHTML(dateValue || selectedPlannerDate)}" required></div><div class="field"><label for="plan-outfit-select">Look</label><select id="plan-outfit-select" name="outfitId" required>${options}</select></div><div class="field"><label for="plan-occasion">Occasion</label><select id="plan-occasion" name="occasion">${occasionOptions}</select></div><div class="field"><label for="plan-notes">Note for yourself (optional)</label><input id="plan-notes" name="notes" maxlength="120" placeholder="e.g. bring a light layer"></div></form>`;
    showModal("Plan an outfit", "Give a look a date and a reason to wear it.", body, `<span class="field-hint">Saved on this device.</span><button class="button button-primary" form="plan-form" type="submit">${icon("calendar")} Add to planner</button>`);
    const outfitSelect = $("#plan-outfit-select");
    const occasionSelect = $("#plan-occasion");
    const selected = state.outfits.find(outfit => outfit.id === outfitSelect?.value);
    if (selected && occasionSelect && OCCASIONS.includes(selected.occasion)) occasionSelect.value = selected.occasion;
  }

  function openClearDataModal() {
    const body = `<p class="modal-alert" style="font-size:11px;color:#67685f">This will remove your wardrobe photos, saved looks, plans, weather choice and profile preferences from this browser. You can export your data first from your profile.</p><form id="clear-data-form"></form>`;
    showModal("Clear your FITOUT data?", "This change cannot be undone.", body, `<button class="button button-light" data-action="close-modal">Keep my data</button><button class="button button-danger" form="clear-data-form" type="submit">${icon("trash")} Clear all local data</button>`);
  }

  function openTryOnInfo() {
    const names = [...selectedTryOnItems].map(itemById).filter(Boolean).map(item => item.name || item.category);
    const configured = feedIntegrationStatus.available && feedIntegrationStatus.tryOn?.configured;
    if (!configured) {
      const detail = !feedIntegrationStatus.available ? "Realistic garment transfer is not included in this free preview. It needs a separate FASHN service and API key." : "Add FASHN_API_KEY to the FITOUT server environment. Keep the key private; it is never sent to the browser.";
      showModal("Realistic try-on setup", "FITOUT can arrange wardrobe pieces into a complete outfit preview. A photo-based on-body image needs a garment-transfer service.", `<div class="profile-note" style="padding:15px"><p>${escapeHTML(detail)}</p><p>Your selected photo and clothing images are still only in this app. Nothing has been sent.</p></div>`, `<button class="button button-light" data-action="close-modal">Back to fitting room</button><button class="button button-primary" data-view="profile">${icon("info")} View setup status</button>`);
      return;
    }
    showModal("Generate this look?", "FITOUT will send your selected images to FASHN for realistic garment transfer.", `<div class="profile-note" style="padding:15px"><p><strong>${names.length} wardrobe ${names.length === 1 ? "piece" : "pieces"}:</strong> ${escapeHTML(names.join(", "))}</p><p>Your person photo and selected clothing photos will leave this device only if you continue. FASHN processes them for the run, then deletes the input images; its generated output may remain on its CDN for up to three days. The result is kept only in this tab unless you save it.</p><p>Generation uses FASHN credits. FITOUT requests one balanced 1k look; the provider may perform extra image steps, so the credit use can vary.</p></div>`, `<button class="button button-light" data-action="close-modal">Cancel</button><button class="button button-primary" data-action="generate-tryon">${icon("sparkles")} Send images and generate</button>`);
  }

  function clearTryOnResult() {
    if (tryOnResultUrl.startsWith("blob:")) URL.revokeObjectURL(tryOnResultUrl);
    tryOnResultUrl = "";
    tryOnResultCredits = 0;
  }

  function tryOnResultObjectUrl(dataUri) {
    const match = String(dataUri || "").match(/^data:(image\/(?:png|jpeg|webp));base64,([a-z0-9+/=]+)$/i);
    if (!match) throw new Error("The try-on result could not be opened.");
    const binary = atob(match[2]);
    const bytes = new Uint8Array(binary.length);
    for (let index = 0; index < binary.length; index += 1) bytes[index] = binary.charCodeAt(index);
    return URL.createObjectURL(new Blob([bytes], { type: match[1] }));
  }

  async function runRealisticTryOn() {
    const pieces = [...selectedTryOnItems].map(itemById).filter(Boolean);
    if (!selectedSelfie || !pieces.length) { showToast("Add your photo and select wardrobe pieces first."); return; }
    if (pieces.length > 5) { showToast("Choose up to five wardrobe pieces for one realistic look."); return; }
    if (pieces.some(item => !tryOnPhotoOf(item))) { showToast("Re-add every selected clothing photo directly from this device first."); return; }
    const selectedPhoto = selectedSelfie;
    const selectedImages = [selectedPhoto, ...pieces.map(tryOnPhotoOf)];
    tryOnIsGenerating = true;
    clearTryOnResult();
    closeModal();
    render();
    try {
      const response = await fetch("/api/tryon", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ consent: true, images: selectedImages })
      });
      const started = await response.json().catch(() => ({}));
      if (!response.ok || !started.id || !started.runToken) throw new Error(started.error || "The try-on service could not start this look.");
      let result = null;
      const deadline = Date.now() + 8 * 60 * 1000;
      while (Date.now() < deadline) {
        await new Promise(resolve => setTimeout(resolve, 2500));
        const statusResponse = await fetch(`/api/tryon/status?id=${encodeURIComponent(started.id)}&token=${encodeURIComponent(started.runToken)}`, { cache: "no-store" });
        const status = await statusResponse.json().catch(() => ({}));
        if (!statusResponse.ok) throw new Error(status.error || "The try-on service could not return this look.");
        if (status.status === "completed") { result = status; break; }
        if (status.status === "failed") throw new Error(status.error || "The try-on service could not create this look.");
      }
      if (!result?.image) throw new Error("This look is taking longer than expected. Please try again in a moment.");
      tryOnResultUrl = tryOnResultObjectUrl(result.image);
      tryOnResultCredits = Number(result.creditsUsed || 0);
      showToast("Your realistic try-on is ready. Save it before leaving this tab.");
    } catch (error) {
      showToast(error.message || "Could not create this try-on. Check the server connection and try again.");
    } finally {
      tryOnIsGenerating = false;
      if (view === "tryon") render();
    }
  }

  async function compressImage(file, maxSide = 1100) {
    if (!file || !file.type.startsWith("image/")) throw new Error("Choose a photo file to add.");
    if (file.size > 12 * 1024 * 1024) throw new Error("That photo is over 12 MB. Choose a smaller image.");
    let bitmap;
    try { bitmap = await createImageBitmap(file); }
    catch { throw new Error("This photo could not be opened. Try a JPG, PNG or WEBP image."); }
    const scale = Math.min(1, maxSide / Math.max(bitmap.width, bitmap.height));
    const canvas = document.createElement("canvas");
    canvas.width = Math.max(1, Math.round(bitmap.width * scale));
    canvas.height = Math.max(1, Math.round(bitmap.height * scale));
    const context = canvas.getContext("2d", { alpha: false });
    context.fillStyle = "#f8f6f2";
    context.fillRect(0, 0, canvas.width, canvas.height);
    context.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
    bitmap.close?.();
    const blob = await new Promise(resolve => canvas.toBlob(resolve, "image/jpeg", .78));
    if (!blob) throw new Error("Could not resize that image. Try another one.");
    return await new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => resolve(String(reader.result));
      reader.onerror = () => reject(new Error("Could not read that photo."));
      reader.readAsDataURL(blob);
    });
  }

  function fileStem(name) {
    return String(name || "Wardrobe piece").replace(/\.[^.]+$/, "").replace(/[_-]+/g, " ").trim().replace(/\s+/g, " ").slice(0, 65) || "Wardrobe piece";
  }

  function splitOccasions(value) {
    return String(value || "").split(",").map(item => item.trim()).filter(Boolean).slice(0, 8);
  }

  function openTrend(id) {
    setView("explore");
    const card = $(`[data-trend-id="${CSS.escape(id)}"]`, $("#view-root"));
    card?.scrollIntoView({ behavior: "smooth", block: "center" });
  }

  async function fetchWeather(city) {
    const status = $("#weather-status");
    if (status) status.textContent = "Finding your city…";
    const geoURL = new URL("https://geocoding-api.open-meteo.com/v1/search");
    geoURL.search = new URLSearchParams({ name: city, count: "1", language: "en", format: "json" }).toString();
    const locationResponse = await fetch(geoURL, { headers: { Accept: "application/json" } });
    if (!locationResponse.ok) throw new Error("Weather location search is unavailable right now.");
    const locationData = await locationResponse.json();
    const place = locationData.results?.[0];
    if (!place) throw new Error("We could not find that city. Try adding its country name.");
    if (status) status.textContent = `Getting the forecast for ${place.name}…`;
    const forecastURL = new URL("https://api.open-meteo.com/v1/forecast");
    forecastURL.search = new URLSearchParams({ latitude: String(place.latitude), longitude: String(place.longitude), current: "temperature_2m,apparent_temperature,relative_humidity_2m,weather_code", daily: "precipitation_probability_max,temperature_2m_max,temperature_2m_min", forecast_days: "1", timezone: "auto" }).toString();
    const forecastResponse = await fetch(forecastURL, { headers: { Accept: "application/json" } });
    if (!forecastResponse.ok) throw new Error("The forecast could not be loaded. Please try again.");
    const forecast = await forecastResponse.json();
    const current = forecast.current || {};
    const daily = forecast.daily || {};
    const placeLabel = [place.name, place.admin1, place.country].filter(Boolean).filter((value, index, list) => list.indexOf(value) === index).join(", ");
    state.weather = { place: placeLabel, temp: Number(current.temperature_2m), feelsLike: Number(current.apparent_temperature ?? current.temperature_2m), humidity: Number(current.relative_humidity_2m || 0), code: Number(current.weather_code || 0), rainChance: Number(daily.precipitation_probability_max?.[0] || 0), low: Number(daily.temperature_2m_min?.[0] || current.temperature_2m), high: Number(daily.temperature_2m_max?.[0] || current.temperature_2m), fetchedAt: Date.now() };
    state.settings.location = placeLabel;
    persist(false);
    closeModal();
    render();
    showToast(`Weather added for ${place.name}.`);
  }

  function toggleItemFavorite(id) {
    const item = itemById(id);
    if (!item) return;
    item.favorite = !item.favorite;
    persist();
    render();
    showToast(item.favorite ? "Added to your favourites." : "Removed from your favourites.");
  }

  function createOutfitSave(match) {
    if (!match) return null;
    let saved = state.outfits.find(outfit => outfit.id === match.id);
    if (saved) return saved;
    saved = { ...match, ids: [...match.ids], reasons: [...match.reasons], createdAt: Date.now() };
    state.outfits.unshift(saved);
    persist(false);
    return saved;
  }

  function showConfirmRemoveItem(id) {
    const item = itemById(id);
    if (!item) return;
    const body = `<p class="modal-alert" style="font-size:11px;color:#67685f">Remove <strong>${escapeHTML(item.name)}</strong> from your wardrobe? Saved outfit references will no longer show this piece.</p>`;
    showModal("Remove this wardrobe piece?", "This only removes the saved photo and details from this browser.", body, `<button class="button button-light" data-action="edit-item" data-item-id="${escapeHTML(id)}">Cancel</button><button class="button button-danger" data-action="confirm-delete-item" data-item-id="${escapeHTML(id)}">${icon("trash")} Remove piece</button>`);
  }

  function downloadBlob(filename, blob) {
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = filename;
    document.body.append(link);
    link.click();
    link.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  function canvasRoundedRect(context, x, y, width, height, radius) {
    const r = Math.min(radius, width / 2, height / 2);
    context.beginPath();
    context.moveTo(x + r, y);
    context.arcTo(x + width, y, x + width, y + height, r);
    context.arcTo(x + width, y + height, x, y + height, r);
    context.arcTo(x, y + height, x, y, r);
    context.arcTo(x, y, x + width, y, r);
    context.closePath();
  }

  function canvasFitText(context, value, maxWidth) {
    let text = String(value || "");
    while (text.length > 2 && context.measureText(text).width > maxWidth) text = `${text.slice(0, -2)}…`;
    return text;
  }

  function loadStylePhoto(item) {
    const src = photoOf(item);
    if (!src) return Promise.resolve(null);
    return new Promise(resolve => {
      const image = new Image();
      if (/^https?:\/\//i.test(src)) image.crossOrigin = "anonymous";
      image.onload = () => resolve(image);
      image.onerror = () => resolve(null);
      image.src = src;
    });
  }

  async function createStyleImage(outfit) {
    const pieces = (outfit.ids || []).map(itemById).filter(Boolean);
    if (!pieces.length) throw new Error("This look no longer has wardrobe pieces to include.");
    const photos = await Promise.all(pieces.map(loadStylePhoto));
    const canvas = document.createElement("canvas");
    canvas.width = 1080;
    canvas.height = 1440;
    const context = canvas.getContext("2d", { alpha: false });
    if (!context) throw new Error("Could not prepare the outfit image on this device.");

    context.fillStyle = "#f7f5ef";
    context.fillRect(0, 0, canvas.width, canvas.height);
    context.fillStyle = "#857a5e";
    context.font = "700 20px Arial, sans-serif";
    context.fillText("FITOUT  /  AI STYLIST", 64, 70);
    context.fillStyle = "#262821";
    context.font = "500 54px Georgia, serif";
    context.fillText(canvasFitText(context, outfit.title || "A considered combination", 950), 64, 145);
    context.fillStyle = "#73746a";
    context.font = "22px Arial, sans-serif";
    context.fillText(canvasFitText(context, `${outfit.occasion || "Everyday"} · ${outfit.vibe || "Easy and considered"}`, 900), 66, 190);
    canvasRoundedRect(context, 64, 220, 420, 44, 22);
    context.fillStyle = "#eae5d9";
    context.fill();
    context.fillStyle = "#706347";
    context.font = "700 15px Arial, sans-serif";
    context.fillText(`YOUR WARDROBE · ${pieces.length} ${pieces.length === 1 ? "PIECE" : "PIECES"}`, 84, 248);

    const columns = pieces.length === 1 ? 1 : 2;
    const rows = Math.ceil(pieces.length / columns);
    const margin = 64;
    const gap = 20;
    const gridTop = 292;
    const gridBottom = 1320;
    const tileWidth = (canvas.width - margin * 2 - gap * (columns - 1)) / columns;
    const tileHeight = (gridBottom - gridTop - gap * (rows - 1)) / rows;
    pieces.forEach((item, index) => {
      const row = Math.floor(index / columns);
      const column = index % columns;
      const columnsInRow = row === rows - 1 && pieces.length % columns ? pieces.length % columns : columns;
      const x = columnsInRow === 1 ? (canvas.width - tileWidth) / 2 : margin + column * (tileWidth + gap);
      const y = gridTop + row * (tileHeight + gap);
      canvasRoundedRect(context, x, y, tileWidth, tileHeight, 20);
      context.fillStyle = "#fffefa";
      context.fill();
      context.strokeStyle = "#e5e0d4";
      context.lineWidth = 2;
      context.stroke();

      const imageX = x + 14;
      const imageY = y + 14;
      const imageWidth = tileWidth - 28;
      const imageHeight = tileHeight - 92;
      canvasRoundedRect(context, imageX, imageY, imageWidth, imageHeight, 13);
      context.save();
      context.clip();
      context.fillStyle = "#f1eee7";
      context.fillRect(imageX, imageY, imageWidth, imageHeight);
      const photo = photos[index];
      if (photo) {
        const scale = Math.min((imageWidth - 30) / photo.width, (imageHeight - 24) / photo.height);
        const drawWidth = photo.width * scale;
        const drawHeight = photo.height * scale;
        context.drawImage(photo, imageX + (imageWidth - drawWidth) / 2, imageY + (imageHeight - drawHeight) / 2, drawWidth, drawHeight);
      } else {
        context.fillStyle = "#988969";
        context.font = "500 32px Georgia, serif";
        context.textAlign = "center";
        context.fillText(canvasFitText(context, item.type || item.category || "Wardrobe piece", imageWidth - 36), imageX + imageWidth / 2, imageY + imageHeight / 2);
        context.textAlign = "left";
      }
      context.restore();

      context.fillStyle = "#988763";
      context.font = "700 14px Arial, sans-serif";
      context.fillText(canvasFitText(context, item.type || item.category || "Wardrobe piece", tileWidth - 48), x + 24, y + tileHeight - 49);
      context.fillStyle = "#303129";
      context.font = "500 19px Arial, sans-serif";
      context.fillText(canvasFitText(context, item.name || item.category || "Wardrobe piece", tileWidth - 48), x + 24, y + tileHeight - 22);
    });

    context.strokeStyle = "#ded9ce";
    context.lineWidth = 1;
    context.beginPath();
    context.moveTo(64, 1360);
    context.lineTo(1016, 1360);
    context.stroke();
    context.fillStyle = "#858276";
    context.font = "700 14px Arial, sans-serif";
    context.fillText("A COMPLETE LOOK, BUILT FROM YOUR CLOSET", 64, 1390);
    context.textAlign = "right";
    context.font = "16px Georgia, serif";
    context.fillText("fitout", 1016, 1390);
    context.textAlign = "left";

    const blob = await new Promise(resolve => canvas.toBlob(resolve, "image/png"));
    if (!blob) throw new Error("Could not create the outfit image. Please try again.");
    return blob;
  }

  async function exportStyleImage(outfit, shouldShare, button) {
    const oldLabel = button.innerHTML;
    button.disabled = true;
    button.setAttribute("aria-busy", "true");
    button.textContent = shouldShare ? "Preparing image…" : "Saving image…";
    try {
      const blob = await createStyleImage(outfit);
      const safeTitle = String(outfit.title || "style").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "").slice(0, 48) || "style";
      const filename = `fitout-${safeTitle}.png`;
      if (shouldShare && typeof navigator.share === "function" && typeof File !== "undefined") {
        const file = new File([blob], filename, { type: "image/png" });
        try {
          if (typeof navigator.canShare !== "function" || navigator.canShare({ files: [file] })) {
            await navigator.share({ files: [file], title: outfit.title || "My FITOUT style", text: `My ${outfit.occasion || "new"} look from FITOUT.` });
            showToast("Your complete style was shared.");
            return;
          }
        } catch (error) {
          if (error?.name === "AbortError") return;
        }
      }
      downloadBlob(filename, blob);
      showToast(shouldShare ? "Image saved. Share it from your photos." : "Complete style saved as an image.");
    } catch (error) {
      showToast(error?.message || "Could not prepare the outfit image.");
    } finally {
      button.disabled = false;
      button.removeAttribute("aria-busy");
      button.innerHTML = oldLabel;
    }
  }

  function exportData() {
    const data = { exportedAt: new Date().toISOString(), app: "FITOUT", version: 1, ...state };
    downloadBlob("fitout-my-style-data.json", new Blob([JSON.stringify(data, null, 2)], { type: "application/json" }));
    showToast("Your FITOUT data export is ready.");
  }

  function closeSidebar() {
    $("#sidebar")?.classList.remove("is-open");
    $("#sidebar-scrim")?.classList.remove("is-visible");
  }

  function handleClick(event) {
    const viewTarget = event.target.closest("[data-view]");
    const actionTarget = event.target.closest("[data-action]");
    if (viewTarget) {
      event.preventDefault();
      closeModal();
      setView(viewTarget.dataset.view);
      return;
    }
    if (!actionTarget) {
      if (!event.target.closest("#notification-popover") && !event.target.closest("#notification-button")) $("#notification-popover").hidden = true;
      if (!event.target.closest(".search-box") && !event.target.closest("#search-results")) $("#search-results").hidden = true;
      return;
    }
    const action = actionTarget.dataset.action;
    const id = actionTarget.dataset.itemId;
    switch (action) {
      case "add-item": openAddItemsModal(); break;
      case "open-qr-scanner": openQrScanner(); break;
      case "use-pasted-qr": {
        const raw = $("#qr-pasted-text")?.value || "";
        if (!raw.trim()) { showToast("Paste the QR code contents first."); break; }
        processScannedQr(raw);
        break;
      }
      case "add-wishlist-item": openWishlistEditor(); break;
      case "wishlist-edit": {
        const wishlistItem = state.wishlist.find(item => item.id === actionTarget.dataset.wishlistId);
        if (wishlistItem) openWishlistEditor(wishlistItem, "edit");
        break;
      }
      case "wishlist-remove": {
        const wishlistItem = state.wishlist.find(item => item.id === actionTarget.dataset.wishlistId);
        if (!wishlistItem) break;
        showModal("Remove this wishlist item?", "This removes the item and its purchase reminder from this device.", `<p class="modal-alert">Remove <strong>${escapeHTML(wishlistItem.name)}</strong> from your wishlist?</p>`, `<button class="button button-light" data-action="wishlist-edit" data-wishlist-id="${escapeHTML(wishlistItem.id)}">Keep item</button><button class="button button-danger" data-action="confirm-remove-wishlist" data-wishlist-id="${escapeHTML(wishlistItem.id)}">${icon("trash")} Remove item</button>`);
        break;
      }
      case "confirm-remove-wishlist": {
        const wishlistId = actionTarget.dataset.wishlistId;
        state.wishlist = state.wishlist.filter(item => item.id !== wishlistId);
        state.wishlistReminders = state.wishlistReminders.filter(reminder => reminder.wishlistId !== wishlistId);
        persist(false); closeModal(); render(); showToast("Wishlist item removed.");
        break;
      }
      case "wishlist-to-wardrobe": moveWishlistToWardrobe(actionTarget.dataset.wishlistId); break;
      case "open-wishlist-reminder": {
        const reminder = state.wishlistReminders.find(item => item.id === actionTarget.dataset.reminderId);
        if (reminder) reminder.read = true;
        persist(false); syncChrome(); $("#notification-popover").hidden = true; setView("saved");
        break;
      }
      case "edit-item": openEditItemModal(id); break;
      case "search-open-item": $("#search-results").hidden = true; $("#global-search").value = ""; openEditItemModal(id); break;
      case "remove-profile-photo": state.settings.avatar = ""; persist(false); syncChrome(); showToast("Profile photo removed."); break;
      case "toggle-item-favorite": event.stopPropagation(); toggleItemFavorite(id); break;
      case "wardrobe-filter": wardrobeFilter = actionTarget.dataset.filter || "All"; wardrobeTypeFilter = ""; render(); break;
      case "reset-wardrobe-filter": wardrobeFilter = "All"; wardrobeTypeFilter = ""; wardrobeSearch = ""; render(); break;
      case "wardrobe-rack-step": stepWardrobeRack(Number(actionTarget.dataset.step || 0)); break;
      case "wardrobe-rack-toggle": { wardrobeRackPlaying = !wardrobeRackPlaying; const rack = $("#wardrobe-rack"); const control = $(".rack-motion-control", rack); rack?.classList.toggle("is-motion-paused", !wardrobeRackPlaying); if (control) { control.textContent = wardrobeRackPlaying ? "Pause motion" : "Play motion"; control.setAttribute("aria-pressed", String(wardrobeRackPlaying)); } syncWardrobeRackMotion(); break; }
      case "wardrobe-search-focus": { const input = $("#global-search"); if (window.matchMedia("(max-width: 680px)").matches) { $(".search-box").classList.add("is-open"); } input?.focus(); break; }
      case "set-weather": openWeatherModal(); break;
      case "explore-filter": exploreFilter = actionTarget.dataset.filter || "For you"; render(); break;
      case "save-trend": {
        const trendId = actionTarget.dataset.trendId;
        state.savedTrends = state.savedTrends.includes(trendId) ? state.savedTrends.filter(value => value !== trendId) : [...state.savedTrends, trendId];
        persist(); render(); showToast(state.savedTrends.includes(trendId) ? "Saved to your style notes." : "Removed from your style notes."); break;
      }
      case "connect-pinterest": {
        if (!feedIntegrationStatus.checked || !feedIntegrationStatus.available) { showToast("Start FITOUT with `node server.js` to connect Pinterest."); break; }
        if (!feedIntegrationStatus.pinterest.configured) { openPinterestSetup(); break; }
        window.location.assign("/api/pinterest/connect");
        break;
      }
      case "disconnect-pinterest": {
        fetch("/api/pinterest/disconnect", { method: "POST" }).then(response => { if (!response.ok) throw new Error("Could not disconnect Pinterest."); return loadConnectedFeeds(true); }).then(() => showToast("Pinterest was disconnected.")).catch(error => showToast(error.message || "Could not disconnect Pinterest."));
        break;
      }
      case "refresh-connected-feeds": loadConnectedFeeds(true).then(() => showToast("Connected feeds refreshed.")); break;
      case "configure-brand-feeds": openBrandFeedSetup(); break;
      case "builder-category": selectedBuilderCategory = actionTarget.dataset.category || "All"; selectedBuilderType = ""; render(); break;
      case "builder-toggle-item": {
        if (selectedBuilderIds.has(id)) selectedBuilderIds.delete(id);
        else {
          const item = itemById(id);
          if (!item || !builderItemIsAvailable(item)) break;
          if (item.category === "Dresses") {
            [...selectedBuilderIds].map(itemById).filter(Boolean).filter(piece => ["Tops", "Bottoms"].includes(piece.category)).forEach(piece => selectedBuilderIds.delete(piece.id));
          } else if (["Tops", "Bottoms"].includes(item.category)) {
            [...selectedBuilderIds].map(itemById).filter(piece => piece?.category === "Dresses").forEach(piece => selectedBuilderIds.delete(piece.id));
          }
          selectedBuilderIds.add(id);
        }
        render();
        break;
      }
      case "builder-remove-item": selectedBuilderIds.delete(id); render(); break;
      case "builder-clear": selectedBuilderIds.clear(); render(); break;
      case "builder-save": {
        const match = builderOutfitMatch();
        if (match) { createOutfitSave(match); render(); showToast("Outfit board saved to your collection."); }
        break;
      }
      case "builder-plan": {
        currentMatch = builderOutfitMatch();
        if (currentMatch) openPlanModal(selectedPlannerDate, currentMatch.id);
        break;
      }
      case "builder-save-image":
      case "builder-share-image": {
        const match = builderOutfitMatch();
        if (match) void exportStyleImage(match, action === "builder-share-image", actionTarget);
        break;
      }
      case "next-look": {
        const form = $("#stylist-form");
        if (form && state.items.some(itemIsForCurrentWearer)) {
          const data = new FormData(form);
          currentMatch = buildOutfit(String(data.get("occasion") || "Everyday"), String(data.get("vibe") || "Easy and considered"), ++matchCycle);
          render();
          if (currentMatch) showToast("A fresh combination from your wardrobe is ready.");
        }
        break;
      }
      case "save-look": {
        const match = currentMatch && currentMatch.id === actionTarget.dataset.matchId ? currentMatch : null;
        if (match) { createOutfitSave(match); render(); showToast("Look saved to your collection."); }
        break;
      }
      case "save-style-image":
      case "share-style-image": {
        const match = currentMatch && currentMatch.id === actionTarget.dataset.matchId ? currentMatch : null;
        if (match) void exportStyleImage(match, action === "share-style-image", actionTarget);
        break;
      }
      case "view-daily": { const daily = currentDailySuggestion(); if (daily) { currentMatch = daily; setView("stylist"); } break; }
      case "save-daily": { const daily = currentDailySuggestion(); if (daily) { createOutfitSave(daily); render(); showToast("Today's look is in your saved collection."); } break; }
      case "refresh-daily": { const before = currentDailySuggestion(); const previousKey = before?.ids.slice().sort().join("|"); const next = currentDailySuggestion(true); render(); showToast(next && next.ids.slice().sort().join("|") !== previousKey ? "A fresh daily edit is ready." : "This is the only complete combination in your wardrobe so far. Add more pieces for other looks."); break; }
      case "save-current-and-plan": {
        const saved = createOutfitSave(currentMatch);
        closeModal();
        if (saved) openPlanModal(selectedPlannerDate, saved.id);
        break;
      }
      case "plan-outfit": openPlanModal(actionTarget.dataset.date || selectedPlannerDate, actionTarget.dataset.outfitId || ""); break;
      case "view-outfit": {
        const outfit = state.outfits.find(value => value.id === actionTarget.dataset.outfitId);
        if (outfit) { currentMatch = outfit; setView("stylist"); }
        break;
      }
      case "remove-outfit": {
        const outfit = state.outfits.find(value => value.id === actionTarget.dataset.outfitId);
        if (!outfit) break;
        showModal("Remove this saved look?", "The wardrobe pieces stay in your closet.", `<p class="modal-alert">Remove <strong>${escapeHTML(outfit.title)}</strong> from your saved looks?</p>`, `<button class="button button-light" data-action="close-modal">Keep it</button><button class="button button-danger" data-action="confirm-remove-outfit" data-outfit-id="${escapeHTML(outfit.id)}">${icon("trash")} Remove look</button>`);
        break;
      }
      case "confirm-remove-outfit": state.outfits = state.outfits.filter(outfit => outfit.id !== actionTarget.dataset.outfitId); state.plans = state.plans.filter(plan => plan.outfitId !== actionTarget.dataset.outfitId); persist(); closeModal(); render(); showToast("Saved look removed."); break;
      case "select-planner-day": if (actionTarget.dataset.date) { selectedPlannerDate = actionTarget.dataset.date; render(); } break;
      case "planner-prev": plannerMonth = new Date(plannerMonth.getFullYear(), plannerMonth.getMonth() - 1, 1); render(); break;
      case "planner-next": plannerMonth = new Date(plannerMonth.getFullYear(), plannerMonth.getMonth() + 1, 1); render(); break;
      case "open-special-event":
      case "plan-event-look": {
        const eventDate = actionTarget.dataset.eventDate;
        if (eventDate) {
          $("#notification-popover").hidden = true;
          selectedPlannerDate = eventDate;
          plannerMonth = new Date(`${eventDate}T12:00:00`);
          if (action === "plan-event-look") openPlanModal(eventDate);
          else setView("planner");
        }
        break;
      }
      case "enable-event-notifications": {
        if (!("Notification" in window) || !window.isSecureContext) { showToast("Browser alerts are unavailable here; in-app reminders will still appear."); break; }
        Notification.requestPermission().then(permission => {
          if (permission === "granted") { checkSpecialEventNotifications(); checkWishlistPurchaseReminders(); showToast("Browser notifications are enabled."); }
          else showToast("In-app event reminders are still available from the bell.");
          updateNotificationPopover();
        }).catch(() => showToast("Could not enable browser alerts. In-app reminders are still available."));
        break;
      }
      case "remove-plan": state.plans = state.plans.filter(plan => plan.id !== actionTarget.dataset.planId); persist(); render(); showToast("Outfit removed from your planner."); break;
      case "toggle-tryon-item": {
        if (tryOnIsGenerating) { showToast("Wait for the current try-on to finish first."); break; }
        if (selectedTryOnItems.has(id)) selectedTryOnItems.delete(id);
        else if (selectedTryOnItems.size >= 5) { showToast("Choose up to five pieces for one realistic look."); break; }
        else selectedTryOnItems.add(id);
        clearTryOnResult(); render(); break;
      }
      case "tryon-category": selectedTryOnCategory = actionTarget.dataset.category || "All"; selectedTryOnType = ""; render(); break;
      case "tryon-shelf": selectedTryOnShelf = actionTarget.dataset.shelf || "wardrobe"; render(); break;
      case "reset-tryon": if (tryOnIsGenerating) { showToast("Wait for the current try-on to finish first."); break; } selectedSelfie = ""; clearTryOnResult(); selectedTryOnItems.clear(); selectedTryOnCategory = "All"; selectedTryOnType = ""; selectedTryOnShelf = "wardrobe"; render(); showToast("Fitting room reset."); break;
      case "remove-selfie": if (tryOnIsGenerating) { showToast("Wait for the current try-on to finish first."); break; } selectedSelfie = ""; clearTryOnResult(); render(); break;
      case "request-tryon": if (selectedSelfie && selectedTryOnItems.size) openTryOnInfo(); break;
      case "generate-tryon": runRealisticTryOn(); break;
      case "save-tryon-result": {
        if (!tryOnResultUrl) break;
        const link = document.createElement("a");
        link.href = tryOnResultUrl;
        link.download = `fitout-look-${localDateKey(new Date())}.png`;
        document.body.appendChild(link); link.click(); link.remove();
        showToast("Try-on image saved to your device.");
        break;
      }
      case "delete-item": showConfirmRemoveItem(id); break;
      case "confirm-delete-item": state.items = state.items.filter(item => item.id !== id); selectedTryOnItems.delete(id); selectedBuilderIds.delete(id); state.outfits = state.outfits.map(outfit => ({ ...outfit, ids: outfit.ids.filter(itemId => itemId !== id) })); state.plans = state.plans.map(plan => ({ ...plan, ids: (plan.ids || []).filter(itemId => itemId !== id) })); if (currentMatch?.ids.includes(id)) currentMatch = null; persist(false); closeModal(); render(); showToast("Piece removed from your wardrobe."); break;
      case "clear-data": openClearDataModal(); break;
      case "export-data": exportData(); break;
      case "install-app": installApp(); break;
      case "close-modal": closeModal(); break;
      default: break;
    }
  }

  async function installApp() {
    if (window.Capacitor?.isNativePlatform?.()) {
      showToast("FITOUT is installed on this device.");
      return;
    }
    if (!installPrompt) {
      showToast("Use your browser menu to add FITOUT to your home screen.");
      return;
    }
    installPrompt.prompt();
    await installPrompt.userChoice;
    installPrompt = null;
  }

  function formValues(form) {
    return Object.fromEntries(new FormData(form).entries());
  }

  async function submitWishlistForm(event, form) {
    event.preventDefault();
    const data = formValues(form);
    const existing = state.wishlist.find(item => item.id === form.dataset.wishlistId);
    const destination = String(event.submitter?.value || (existing ? "update" : "wishlist"));
    if (destination === "wardrobe" && state.items.length >= 80) { showToast("FITOUT supports up to 80 saved pieces in this browser."); return; }
    const reminderEnabled = Boolean(data.reminderEnabled && data.purchaseDate);
    let notificationPermissionRequest = null;
    if (destination !== "wardrobe" && reminderEnabled && window.isSecureContext && "Notification" in window && Notification.permission === "default") {
      try { notificationPermissionRequest = Notification.requestPermission(); } catch { notificationPermissionRequest = null; }
    }
    const photoFile = $("#wishlist-photo-file", form)?.files?.[0];
    const submitButton = event.submitter;
    const originalLabel = submitButton?.innerHTML || "";
    if (submitButton) { submitButton.disabled = true; submitButton.textContent = photoFile ? "Saving photo…" : "Saving…"; }
    try {
      const image = photoFile ? await compressImage(photoFile, 720) : safeURL(existing?.image);
      const purchaseDate = /^\d{4}-\d{2}-\d{2}$/.test(data.purchaseDate || "") ? data.purchaseDate : "";
      const item = {
        id: existing?.id || uid(),
        name: String(data.name || "Wishlist item").trim().slice(0, 80),
        brand: String(data.brand || "").trim().slice(0, 60),
        category: CATEGORIES.includes(data.category) ? data.category : "Other",
        type: String(data.customType || data.type || "").trim().slice(0, 40),
        color: String(data.color || "").trim().slice(0, 40),
        size: String(data.size || "").trim().slice(0, 32),
        price: String(data.price || "").trim().slice(0, 32),
        productUrl: safeProductURL(data.productUrl),
        image,
        purchaseDate,
        reminderEnabled,
        remindedFor: existing?.purchaseDate === purchaseDate && reminderEnabled ? existing.remindedFor : "",
        notes: String(data.notes || "").trim().slice(0, 500),
        createdAt: existing?.createdAt || Date.now()
      };
      if (destination === "wardrobe") {
        const notes = [item.notes, item.brand ? `Brand: ${item.brand}` : "", item.size ? `Size: ${item.size}` : "", item.price ? `Saved price: ${item.price}` : ""].filter(Boolean).join(" · ");
        state.items = [{ id: uid(), name: item.name, category: item.category, type: item.type, audience: activeWearerAudience(), color: item.color, image: item.image, notes, occasions: [], favorite: false, createdAt: Date.now(), brand: item.brand, productUrl: item.productUrl, size: item.size }, ...state.items];
        if (existing) {
          state.wishlist = state.wishlist.filter(value => value.id !== existing.id);
          state.wishlistReminders = state.wishlistReminders.filter(reminder => reminder.wishlistId !== existing.id);
        }
      } else if (destination === "update" && existing) {
        state.wishlist = state.wishlist.map(value => value.id === existing.id ? item : value);
        if (item.purchaseDate !== existing.purchaseDate || !item.reminderEnabled) state.wishlistReminders = state.wishlistReminders.filter(reminder => reminder.wishlistId !== existing.id);
      } else {
        state.wishlist = [item, ...state.wishlist];
      }
      persist(false);
      closeModal();
      render();
      showToast(destination === "wardrobe" ? "Added to your wardrobe." : destination === "update" ? "Wishlist item updated." : "Added to your wishlist.");
      const checkReminders = () => { checkWishlistPurchaseReminders(); const popover = $("#notification-popover"); if (popover && !popover.hidden) updateNotificationPopover(); };
      if (notificationPermissionRequest) notificationPermissionRequest.then(checkReminders).catch(checkReminders);
      else checkReminders();
    } catch (error) {
      if (submitButton) { submitButton.disabled = false; submitButton.innerHTML = originalLabel; }
      showToast(error?.message || "Could not save that wishlist item.");
    }
  }

  async function handleSubmit(event) {
    const form = event.target;
    if (!(form instanceof HTMLFormElement)) return;
    if (form.id === "wishlist-form") { await submitWishlistForm(event, form); return; }
    if (form.id === "stylist-form") {
      event.preventDefault();
      if (!state.items.some(itemIsForCurrentWearer)) return;
      const data = formValues(form);
      currentMatch = buildOutfit(String(data.occasion || "Everyday"), String(data.vibe || "Easy and considered"), matchCycle++);
      render();
      if (currentMatch) showToast("Your wardrobe match is ready.");
      else showToast("Add a top, bottom or dress to build a full look.");
      return;
    }
    if (form.id === "add-items-form") {
      event.preventDefault();
      const files = [...(form.elements.files?.files || [])];
      if (!files.length) { showToast("Choose at least one photo to continue."); return; }
      if (state.items.length + files.length > 80) { showToast("FITOUT supports up to 80 saved pieces in this browser."); return; }
      const data = formValues(form);
      const button = $("button[type=submit]", form);
      if (button) { button.disabled = true; button.textContent = "Adding photos…"; }
      const created = [];
      try {
        for (const [index, file] of files.entries()) {
          const image = await compressImage(file);
          const baseName = String(data.name || "").trim();
          const name = baseName ? (files.length > 1 ? `${baseName} ${index + 1}` : baseName) : fileStem(file.name);
          created.push({ id: uid(), name, category: String(data.category || "Other"), type: String(data.customType || data.type || "").trim().slice(0, 40), audience: activeWearerAudience(), color: String(data.color || "").trim(), image, notes: String(data.notes || "").trim(), occasions: splitOccasions(data.occasions), favorite: false, createdAt: Date.now() + index });
        }
        state.items = [...created, ...state.items];
        persist(false);
        clearPendingPreviews();
        closeModal(); render(); showToast(`${created.length} ${created.length === 1 ? "piece" : "pieces"} added to your wardrobe.`);
      } catch (error) {
        if (button) { button.disabled = false; button.innerHTML = `${icon("plus")} Add to wardrobe`; }
        showToast(error.message || "Could not add those photos.");
      }
      return;
    }
    if (form.id === "edit-item-form") {
      event.preventDefault();
      const item = itemById(form.dataset.itemId);
      if (!item) return;
      const data = formValues(form);
      const file = form.elements.file?.files?.[0];
      try {
        const image = file ? await compressImage(file) : item.image;
        Object.assign(item, { name: String(data.name || item.name).trim(), category: String(data.category || "Other"), type: String(data.customType || data.type || "").trim().slice(0, 40), color: String(data.color || "").trim(), notes: String(data.notes || "").trim(), occasions: splitOccasions(data.occasions), image });
        persist(false); clearPendingPreviews(); closeModal(); render(); showToast("Wardrobe piece updated.");
      } catch (error) { showToast(error.message || "Could not update that photo."); }
      return;
    }
    if (form.id === "weather-form") {
      event.preventDefault();
      const data = formValues(form);
      const button = $("button[type=submit]", form);
      if (button) { button.disabled = true; button.textContent = "Finding forecast…"; }
      try { await fetchWeather(String(data.city || "").trim()); }
      catch (error) { if (button) { button.disabled = false; button.innerHTML = `${icon("search")} Find forecast`; } const status = $("#weather-status"); if (status) status.textContent = error.message || "Weather lookup failed."; }
      return;
    }
    if (form.id === "plan-form") {
      event.preventDefault();
      const data = formValues(form);
      const outfit = state.outfits.find(value => value.id === data.outfitId);
      if (!outfit) { showToast("Choose a saved look first."); return; }
      const plan = { id: uid(), date: String(data.date), outfitId: outfit.id, title: outfit.title, occasion: String(data.occasion || outfit.occasion), ids: [...outfit.ids], notes: String(data.notes || "").trim(), createdAt: Date.now() };
      state.plans.push(plan);
      selectedPlannerDate = plan.date;
      plannerMonth = new Date(`${plan.date}T12:00:00`);
      persist(false); closeModal(); setView("planner"); showToast("Outfit added to your planner.");
      return;
    }
    if (form.id === "size-profile-form") {
      event.preventDefault();
      const data = formValues(form);
      const unit = data.unit === "in" ? "in" : "cm";
      const toCentimeters = value => {
        const number = Number(value);
        if (!Number.isFinite(number) || number <= 0) return "";
        return Number((number * (unit === "in" ? 2.54 : 1)).toFixed(1));
      };
      state.settings = { ...state.settings, sizes: {
        ...(state.settings.sizes || defaultState().settings.sizes),
        unit,
        shoeSystem: ["US", "UK", "EU"].includes(data.shoeSystem) ? data.shoeSystem : "",
        top: String(data.top || "").trim().slice(0, 32),
        bottom: String(data.bottom || "").trim().slice(0, 32),
        dress: String(data.dress || "").trim().slice(0, 32),
        bra: String(data.bra || "").trim().slice(0, 32),
        shoe: String(data.shoe || "").trim().slice(0, 16),
        eyewear: String(data.eyewear || "").trim().slice(0, 32),
        belt: String(data.belt || "").trim().slice(0, 32),
        ring: String(data.ring || "").trim().slice(0, 32),
        wristCm: toCentimeters(data.wristCm),
        headCm: toCentimeters(data.headCm),
        waistCm: toCentimeters(data.waistCm),
        inseamCm: toCentimeters(data.inseamCm),
        neckCm: toCentimeters(data.neckCm)
      } };
      persist(false); render(); showToast("Your sizes are saved. You can update them anytime.");
      return;
    }
    if (form.id === "profile-form") {
      event.preventDefault();
      const data = formValues(form);
      const selectedStyles = [...new Set(new FormData(form).getAll("preferredStyles").filter(value => STYLE_CATEGORIES.includes(value)))];
      const customStyles = [];
      const seenStyles = new Set(STYLE_CATEGORIES.map(value => value.toLowerCase()));
      String(data.customStyles || "").split(/[,;\n]/).map(value => value.trim()).filter(Boolean).forEach(value => {
        const normalized = value.toLowerCase();
        if (seenStyles.has(normalized) || customStyles.length >= 12) return;
        seenStyles.add(normalized);
        customStyles.push(value.slice(0, 40));
      });
      const wearerAudience = ITEM_AUDIENCES.includes(data.wearerAudience) ? data.wearerAudience : "Everyone";
      state.settings = { ...state.settings, name: String(data.name || "").trim(), location: String(data.location || "").trim(), style: String(data.style || "Relaxed polish"), colors: String(data.colors || "").trim(), temperatureUnit: data.temperatureUnit === "F" ? "F" : "C", wearerAudience, preferredStyles: selectedStyles, customStyles };
      state.items = state.items.map(item => ({ ...item, audience: wearerAudience }));
      wardrobeTypeFilter = "";
      selectedTryOnType = "";
      selectedBuilderType = "";
      persist(false); render(); showToast("Your style preferences are saved.");
      return;
    }
    if (form.id === "clear-data-form") {
      event.preventDefault();
      localStorage.removeItem(STORE_KEY);
      state = defaultState(); currentMatch = null; selectedSelfie = ""; selectedTryOnItems.clear(); selectedBuilderIds.clear(); selectedBuilderCategory = "All"; selectedBuilderType = ""; selectedTryOnCategory = "All"; selectedTryOnType = ""; wardrobeFilter = "All"; wardrobeTypeFilter = ""; wardrobeSort = "recent"; wardrobeSearch = "";
      closeModal(); setView("home"); showToast("FITOUT data cleared from this browser.");
      return;
    }
  }

  function handleSearchInput(event) {
    const input = event.target;
    if (input.id === "wardrobe-search") {
      wardrobeSearch = input.value;
      const content = $(".wardrobe-content");
      wardrobeRackLastPosition = null;
      wardrobeRackSeek = null;
      if (content) content.innerHTML = renderWardrobeContent();
      syncWardrobeRackMotion();
      return;
    }
    if (input.id !== "global-search") return;
    const query = input.value.trim().toLowerCase();
    if (view === "wardrobe") { wardrobeSearch = input.value; render(); const updated = $("#global-search"); updated?.focus(); if (updated) updated.setSelectionRange(updated.value.length, updated.value.length); }
    const results = $("#search-results");
    if (!query) { results.hidden = true; results.innerHTML = ""; return; }
    const matches = state.items.filter(item => itemIsForCurrentWearer(item) && `${item.name} ${item.category} ${item.type || ""} ${item.color} ${item.notes}`.toLowerCase().includes(query)).slice(0, 6);
    results.innerHTML = matches.length ? matches.map(item => `<button class="search-result" data-action="search-open-item" data-item-id="${escapeHTML(item.id)}">${photoOf(item) ? `<img class="result-thumb" src="${photoOf(item)}" alt="" />` : `<span class="result-thumb" style="display:grid;place-items:center;color:#9d916f">${icon(categoryIcon(item.category))}</span>`}<span><strong>${escapeHTML(item.name)}</strong><small>${escapeHTML(item.type ? `${item.category} · ${item.type}` : item.category)}${item.color ? ` · ${escapeHTML(item.color)}` : ""}</small></span></button>`).join("") : `<div class="search-empty">No wardrobe pieces match “${escapeHTML(input.value)}”.</div>`;
    results.hidden = false;
  }

  function handleFileInput(event) {
    const input = event.target;
    if (input.id === "qr-image-file") {
      const file = input.files?.[0];
      if (file) void scanQrPhoto(file);
      return;
    }
    if (input.id === "profile-photo-file") {
      const file = input.files?.[0];
      if (!file) return;
      compressImage(file, 520).then(image => {
        state.settings.avatar = image;
        persist(false);
        syncChrome();
        showToast("Profile photo updated.");
      }).catch(error => showToast(error.message || "Could not update your profile photo."));
      return;
    }
    if (input.id === "garment-files" || input.id === "edit-item-photo") {
      pendingFiles = [...(input.files || [])];
      clearPendingPreviews();
      const box = $("#upload-previews");
      if (box) {
        pendingPreviews = pendingFiles.map(file => URL.createObjectURL(file));
        box.innerHTML = pendingPreviews.map((url, index) => `<img src="${url}" alt="Selected wardrobe photo ${index + 1}">`).join("");
      }
    }
    if (input.id === "selfie-file") {
      const file = input.files?.[0];
      if (!file) return;
      if (tryOnIsGenerating) { showToast("Wait for the current try-on to finish first."); input.value = ""; return; }
      compressImage(file).then(image => { selectedSelfie = image; clearTryOnResult(); render(); }).catch(error => showToast(error.message || "Could not open that photo."));
    }
  }

  function handleChange(event) {
    if (event.target.matches("[data-item-category]")) {
      const typeSelect = event.target.form?.querySelector("[data-item-type]");
      if (typeSelect) typeSelect.innerHTML = categoryTypeOptions(event.target.value);
      const customType = event.target.form?.querySelector('[name="customType"]');
      if (customType) customType.value = "";
      return;
    }
    if (event.target.matches("[data-item-type]") && event.target.value) {
      const customType = event.target.form?.querySelector('[name="customType"]');
      if (customType) customType.value = "";
      return;
    }
    if (event.target.id === "wardrobe-type-filter") {
      wardrobeTypeFilter = event.target.value || "";
      const content = $(".wardrobe-content");
      if (content) content.innerHTML = renderWardrobeContent();
      return;
    }
    if (event.target.id === "builder-type-filter") {
      selectedBuilderType = event.target.value || "";
      render();
      return;
    }
    if (event.target.id === "tryon-type-filter") {
      selectedTryOnType = event.target.value || "";
      render();
      return;
    }
      if (event.target.id === "planner-event-country") {
      const country = eventCountryOptions.find(option => option.name === event.target.value) || eventCountryOptions[0];
      state.settings.eventCountry = country.name;
      persist();
      const currentYear = new Date().getFullYear();
      ensurePublicHolidayData(currentYear, country);
      ensurePublicHolidayData(currentYear + 1, country);
      render();
      return;
    }
    if (event.target.id === "size-unit") {
      const unitSelect = event.target;
      const previousUnit = unitSelect.dataset.currentUnit === "in" ? "in" : "cm";
      const nextUnit = unitSelect.value === "in" ? "in" : "cm";
      if (previousUnit !== nextUnit) {
        const factor = previousUnit === "cm" ? 1 / 2.54 : 2.54;
        $$("[data-size-measurement]", $("#size-profile-form")).forEach(input => {
          const value = Number(input.value);
          if (input.value && Number.isFinite(value)) input.value = String(Number((value * factor).toFixed(1)));
        });
        $$(".size-unit-label", $("#size-profile-form")).forEach(label => { label.textContent = `(${nextUnit})`; });
        const unitNote = $("[data-size-unit-note]", $("#size-profile-form"));
        if (unitNote) unitNote.textContent = `Measured in ${nextUnit} unless stated`;
        unitSelect.dataset.currentUnit = nextUnit;
      }
      return;
    }
    if (event.target.id === "style-radar-country") {
      state.settings.country = styleRadarCountries.includes(event.target.value) ? event.target.value : "Global";
      persist();
      render();
      $("#style-radar-country")?.focus({ preventScroll: true });
      return;
    }
    if (event.target.id === "wardrobe-sort") {
      wardrobeSort = event.target.value || "recent";
      const content = $(".wardrobe-content");
      wardrobeRackLastPosition = null;
      wardrobeRackSeek = null;
      if (content) content.innerHTML = renderWardrobeContent();
      syncWardrobeRackMotion();
      return;
    }
    if (event.target.id === "global-search") return;
    if (event.target.matches("#plan-outfit-select")) return;
  }

  function updateNotificationPopover() {
    const popover = $("#notification-popover");
    const planCount = state.plans.filter(plan => plan.date >= localDateKey(new Date())).length;
    const empty = !state.items.length && !state.plans.length && !state.wishlist.length;
    const reminders = upcomingSpecialEventReminders();
    const purchaseReminderContent = (state.wishlistReminders || []).filter(reminder => !reminder.read).slice(0, 6).map(reminder => `<section class="notice-special-events"><p class="eyebrow">WISHLIST PURCHASE REMINDER</p><button class="notice-event" data-action="open-wishlist-reminder" data-reminder-id="${escapeHTML(reminder.id)}"><span class="notice-event-countdown">${escapeHTML(shortDate(reminder.purchaseDate))}</span><strong>Time to buy ${escapeHTML(reminder.name)}</strong><small>Open your wishlist to review this purchase reminder.</small></button></section>`).join("");
    const reminderContent = reminders.length ? `<div class="notice-event-list">${reminders.map(event => `<button class="notice-event" data-action="open-special-event" data-event-date="${escapeHTML(event.date)}"><span class="notice-event-countdown">${escapeHTML(reminderDateLabel(event.daysUntil))}</span><strong>${escapeHTML(event.name)}</strong><small>${escapeHTML(event.cue.headline)} · ${escapeHTML(event.cue.pattern)}</small>${event.approximate ? `<small class="notice-event-approximate">Estimated date; local moon sightings may shift it.</small>` : ""}</button>`).join("")}</div>` : `<div class="notice-row"><span class="notice-dot"></span><p>No special dates in the next week.<small>FITOUT will show a one-week and two-day reminder as occasions approach.</small></p></div>`;
    const browserAlertControl = !window.isSecureContext || !("Notification" in window) ? `<p class="notice-browser-note">In-app reminders are available here. Browser alerts need a secure app window.</p>` : Notification.permission === "granted" ? `<p class="notice-browser-note is-enabled">Browser alerts are enabled when FITOUT is open.</p>` : Notification.permission === "denied" ? `<p class="notice-browser-note">Browser alerts are blocked in browser settings. In-app reminders are still available.</p>` : `<button class="notice-enable-alerts" data-action="enable-event-notifications">${icon("bell")} Enable browser notifications</button>`;
    popover.innerHTML = `<h4>Style and event reminders</h4>${purchaseReminderContent}<section class="notice-special-events"><p class="eyebrow">COMING UP · ${escapeHTML(selectedEventCountry().name.toUpperCase())}</p>${reminderContent}${browserAlertControl}</section>${empty ? `<div class="notice-row"><span class="notice-dot"></span><p>Your wardrobe is ready for its first pieces.<small>Only items you add will be used in your matches.</small></p></div>` : ""}${state.weather ? `<div class="notice-row"><span class="notice-dot"></span><p>${escapeHTML(state.weather.place)} is ${Math.round(Number(state.weather.temp))}° today.<small>Weather can inform your next look.</small></p></div>` : `<div class="notice-row"><span class="notice-dot"></span><p>Add your city to use the current forecast.<small>Your location is only looked up when you choose it.</small></p></div>`}${planCount ? `<div class="notice-row"><span class="notice-dot"></span><p>You have ${planCount} upcoming planned ${planCount === 1 ? "outfit" : "outfits"}.<small>Open the planner to review them.</small></p></div>` : `<div class="notice-row"><span class="notice-dot"></span><p>Save a look and add it to your planner.<small>A little preparation can make mornings easier.</small></p></div>`}`;
    popover.hidden = false;
  }

  document.addEventListener("click", handleClick);
  document.addEventListener("submit", event => { handleSubmit(event).catch(error => showToast(error?.message || "Something went wrong.")); });
  document.addEventListener("input", handleSearchInput);
  document.addEventListener("change", handleFileInput);
  document.addEventListener("change", handleChange);
  window.addEventListener("resize", () => {
    if (view !== "wardrobe") return;
    wardrobeRackLastPosition = null;
    wardrobeRackSeek = null;
    syncWardrobeRackMotion();
  });
  window.matchMedia("(prefers-reduced-motion: reduce)").addEventListener?.("change", event => {
    const control = $(".rack-motion-control");
    if (control) { control.disabled = event.matches; control.textContent = event.matches ? "Motion reduced" : wardrobeRackPlaying ? "Pause motion" : "Play motion"; }
    if (event.matches) wardrobeRackSeek = null;
    syncWardrobeRackMotion();
  });
  $("#mobile-menu")?.addEventListener("click", () => { $("#sidebar").classList.add("is-open"); $("#sidebar-scrim").classList.add("is-visible"); });
  $("#sidebar-scrim")?.addEventListener("click", closeSidebar);
  $("#weather-shortcut")?.addEventListener("click", openWeatherModal);
  $("#notification-button")?.addEventListener("click", () => { const popover = $("#notification-popover"); if (popover.hidden) updateNotificationPopover(); else popover.hidden = true; });
  $("#modal-layer")?.addEventListener("click", event => { if (event.target.id === "modal-layer") closeModal(); });
  $(".search-box")?.addEventListener("click", event => {
    if (window.matchMedia("(max-width: 680px)").matches && !$(".search-box").classList.contains("is-open")) {
      event.preventDefault(); $(".search-box").classList.add("is-open"); $("#global-search").focus();
    }
  });
  document.addEventListener("keydown", event => {
    if (event.key === "Escape") { closeModal(); closeSidebar(); $("#search-results").hidden = true; $("#notification-popover").hidden = true; $(".search-box")?.classList.remove("is-open"); }
    if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") { event.preventDefault(); $(".search-box")?.classList.add("is-open"); $("#global-search")?.focus(); }
    if (event.key === "Enter" && event.target.id === "global-search") { const first = $("[data-action='search-open-item']", $("#search-results")); first?.click(); }
  });
  window.addEventListener("beforeinstallprompt", event => { event.preventDefault(); installPrompt = event; });
  window.addEventListener("pagehide", () => { if (selectedSelfie.startsWith("blob:")) URL.revokeObjectURL(selectedSelfie); clearTryOnResult(); });

  enhanceIcons();
  ensureEventCountryOptions();
  render();
  const pinterestCallbackState = new URLSearchParams(location.search).get("pinterest");
  if (pinterestCallbackState) {
    history.replaceState(null, "", `${location.pathname}${location.hash}`);
    showToast(pinterestCallbackState === "connected" ? "Pinterest connected. Loading your pins…" : "Pinterest authorization was cancelled.");
  }
  void loadConnectedFeeds();
  const initialEventCountry = selectedEventCountry();
  const currentEventYear = new Date().getFullYear();
  ensurePublicHolidayData(currentEventYear, initialEventCountry);
  ensurePublicHolidayData(currentEventYear + 1, initialEventCountry);
  checkSpecialEventNotifications();
  checkWishlistPurchaseReminders();
  document.addEventListener("visibilitychange", () => { if (!document.hidden) { checkSpecialEventNotifications(); checkWishlistPurchaseReminders(); syncChrome(); } });
  window.setInterval(() => { checkSpecialEventNotifications(); checkWishlistPurchaseReminders(); syncChrome(); }, 60 * 60 * 1000);
  if ("serviceWorker" in navigator && location.protocol.startsWith("http")) navigator.serviceWorker.register("./sw.js").catch(() => {});
})();

