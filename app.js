/**
 * Hosts around Oaxaca — app.js
 * Conectado a index.html, Google Sheets (Apps Script) y GitHub.
 */

const API_URL = "https://script.google.com/macros/s/AKfycbxcMwxHXitdqj5Mwc0IfWnZyHpoKpM6yC7BBtZCo_I2eRDF39xtxMlqcZh-d40tuqv-/exec";

const WHATSAPP_NUMBER = "529511277155";
const SPOTIFY_PODCAST_URL = "https://open.spotify.com/show/7BpJ1itoPi8gdVQYtOlhi8?si=44dc611022aa4981";
const SPOTIFY_PLAYLIST_URL = "https://open.spotify.com/playlist/6b6Wprdm0Jtfig7j030E6X?si=de15e65f600f4e2a";

const WHATSAPP_SVG = `<svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91C21.95 6.45 17.5 2 12.04 2zm5.82 14.12c-.24.68-1.42 1.3-1.95 1.38-.5.07-1.13.1-1.83-.12-.43-.14-.98-.32-1.69-.62-2.98-1.29-4.92-4.3-5.07-4.5-.15-.2-1.21-1.61-1.21-3.07 0-1.46.76-2.18 1.03-2.47.27-.29.6-.36.8-.36h.58c.19 0 .44-.07.68.52.24.59.84 2.05.91 2.2.07.15.12.32.02.52-.1.2-.15.32-.29.49-.15.17-.31.38-.44.51-.15.15-.3.31-.13.61.17.29.77 1.27 1.65 2.06 1.13 1.01 2.09 1.32 2.38 1.47.29.15.46.12.63-.07.17-.2.73-.85.92-1.14.2-.29.39-.24.66-.15.27.1 1.71.81 2 .95.29.15.49.22.56.34.07.12.07.7-.17 1.38z"/></svg>`;

const I18N = {
  es: {
    headerSub: "by Gabo Rendón",
    menuTours: "Recorridos",
    menuCalendar: "Nombre Calendárico",
    menuPodcast: "Podcast en Spotify",
    menuPlaylist: "Playlist",
    menuContact: "Contáctanos",
    heroKicker: "EXPLORA CON OJOS NUEVOS",
    heroTitle: "Experience the city like never before",
    heroDesc: "Recorridos culturales guiados por audio con GPS automático y descarga para escuchar sin conexión en Oaxaca.",
    availableTours: "Recorridos Disponibles",
    backFloating: "Recorridos",
    interactiveMap: "Mapa & Geovallas GPS",
    gpsStandby: "GPS en espera • Actívalo cuando inicies tu recorrido",
    autoPlayGps: "Auto-Audio GPS",
    simLabel: "Simulador de llegada GPS (Demo):",
    stopsHeading: "Paradas del Recorrido",
    moreInfo: "Más información",
    explore: "Explorar →",
    loadingRoutes: "Cargando recorridos...",
    noRoutes: "No hay recorridos disponibles por el momento.",
    stops: "paradas",
    lblDuration: "⏱ Duración",
    lblTransport: "🚐 Transporte",
    lblCourtesies: "🎧 Cortesías",
    lblCustomizable: "✨ Personalizable",
    unlockedBadge: "✓ Desbloqueado",
    lockedTitle: "Recorrido bloqueado",
    lockedDesc: "Ingresa tu código de acceso o realiza el pago para escuchar las audioguías y activar el GPS automático.",
    unlockBtn: "Desbloquear",
    unlockedTitle: "Acceso completo activo",
    unlockedDesc: "Ya puedes escuchar todas las paradas y activar el interruptor de Auto-Audio GPS.",
    unlockFirstMsg: "Desbloquea este recorrido para reproducir el audio.",
    audioOnlyEs: "Audio disponible solo en español",
    audioOnlyEn: "Audio disponible solo en inglés",
    noAudioStop: "Esta parada aún no tiene audio cargado.",
    gpsActive: "GPS activo — precisión:",
    gpsDenied: "Permiso de ubicación denegado.",
    validatingCode: "Validando código...",
    simPayOk: "Pago simulado exitoso. ¡Recorrido desbloqueado!",
    calKicker: "COSMOVISIÓN MESOAMERICANA",
    calTitle: "Tu Nombre Calendárico",
    calDesc: "Descubre el numeral, signo, trecena, año solar y señor de la noche según la cuenta sagrada (Tonalpohualli) y el calendario solar (Xiuhpohualli).",
    calDayLabel: "Día",
    calMonthLabel: "Mes",
    calYearLabel: "Año",
    calCorrLabel: "Correlación calendárica",
    calSubmitBtn: "Calcular Nombre Calendárico",
    lblTonalli: "Tonalli",
    subTonalli: "Día",
    lblTrecena: "Trecena",
    subTrecena: "Periodo de 13 días",
    lblXihuitl: "Xihuitl",
    subXihuitl: "Año solar",
    lblYoaltecuhtli: "Yoaltecuhtli",
    subYoaltecuhtli: "Señor de la noche",
    lblXiuhpohualli: "Xiuhpohualli",
    subXiuhpohualli: "Calendario de 365 días",
    calExplainHeading: "Significado de este día",
    themePickerLabel: "Estilo para guardar o compartir:",
    themeCochinilla: "Grana cochinilla",
    themeAnil: "Azul añil",
    themePergamino: "Pergamino",
    shareBtn: "Compartir / Guardar imagen",
    menuReviews: "Reseñas",
    reviewsHeading: "Reseñas",
    writeReviewBtn: "Escribir reseña",
    leaveReviewBtn: "Dejar reseña",
    reviewPromptText: "¡Llegaste al final de tu recorrido! ¿Nos regalas 15 segundos para contar cómo te fue?",
    reviewsKicker: "EXPERIENCIAS REALES",
    allReviewsTitle: "Reseñas de Viajeros",
    filterByRoute: "Filtrar por recorrido",
    allRoutesOpt: "Todos los recorridos",
    reviewModalKicker: "TU OPINIÓN CUENTA",
    ratingLabel: "Calificación",
    reviewNameLabel: "Tu nombre (o inicial)",
    reviewCommentLabel: "Cuéntanos tu experiencia",
    sendReviewBtn: "Enviar reseña",
    noReviewsYet: "Aún no hay reseñas en este idioma.",
    reviewsCountWord: "reseñas",
    viewToursCta: "Ver recorridos"
  },
  en: {
    headerSub: "by Gabo Rendón",
    menuTours: "Tours",
    menuCalendar: "Calendar Name",
    menuPodcast: "Spotify Podcast",
    menuPlaylist: "Playlist",
    menuContact: "Contact us",
    heroKicker: "EXPLORE WITH NEW EYES",
    heroTitle: "Experience the city like never before",
    heroDesc: "Self-guided cultural audio tours with automatic GPS and offline listening in Oaxaca.",
    availableTours: "Available Tours",
    backFloating: "Tours",
    interactiveMap: "Map & GPS Geofences",
    gpsStandby: "GPS standby • Turn it on when you start your tour",
    autoPlayGps: "Auto-Audio GPS",
    simLabel: "GPS arrival simulator (Demo):",
    stopsHeading: "Tour Stops",
    moreInfo: "More info",
    explore: "Explore →",
    loadingRoutes: "Loading tours...",
    noRoutes: "No tours available at the moment.",
    stops: "stops",
    lblDuration: "⏱ Duration",
    lblTransport: "🚐 Transportation",
    lblCourtesies: "🎧 Digital perks",
    lblCustomizable: "✨ Customizable",
    unlockedBadge: "✓ Unlocked",
    lockedTitle: "Tour locked",
    lockedDesc: "Enter your access code or complete payment to listen to the audio guides and enable Auto-Audio GPS.",
    unlockBtn: "Unlock",
    unlockedTitle: "Full access active",
    unlockedDesc: "You can now listen to every stop and turn on Auto-Audio GPS.",
    unlockFirstMsg: "Unlock this tour to play the audio.",
    audioOnlyEs: "Audio available in Spanish only",
    audioOnlyEn: "Audio available in English only",
    noAudioStop: "This stop doesn't have an audio file yet.",
    gpsActive: "GPS active — accuracy:",
    gpsDenied: "Location permission denied.",
    validatingCode: "Validating code...",
    simPayOk: "Simulated payment successful. Tour unlocked!",
    calKicker: "MESOAMERICAN COSMOVISION",
    calTitle: "Your Calendar Name",
    calDesc: "Discover your number, day sign, trecena, solar year, and lord of the night according to the sacred count (Tonalpohualli) and solar calendar (Xiuhpohualli).",
    calDayLabel: "Day",
    calMonthLabel: "Month",
    calYearLabel: "Year",
    calCorrLabel: "Calendar correlation",
    calSubmitBtn: "Calculate Calendar Name",
    lblTonalli: "Tonalli",
    subTonalli: "Day",
    lblTrecena: "Trecena",
    subTrecena: "13-day period",
    lblXihuitl: "Xihuitl",
    subXihuitl: "Solar year",
    lblYoaltecuhtli: "Yoaltecuhtli",
    subYoaltecuhtli: "Lord of the night",
    lblXiuhpohualli: "Xiuhpohualli",
    subXiuhpohualli: "365-day calendar",
    calExplainHeading: "Meaning of this day",
    themePickerLabel: "Style to save or share:",
    themeCochinilla: "Cochineal red",
    themeAnil: "Indigo blue",
    themePergamino: "Parchment",
    shareBtn: "Share / Save image",
    menuReviews: "Reviews",
    reviewsHeading: "Reviews",
    writeReviewBtn: "Write a review",
    leaveReviewBtn: "Leave a review",
    reviewPromptText: "You reached the end of your tour! Got 15 seconds to share how it went?",
    reviewsKicker: "REAL EXPERIENCES",
    allReviewsTitle: "Traveler Reviews",
    filterByRoute: "Filter by tour",
    allRoutesOpt: "All tours",
    reviewModalKicker: "YOUR VOICE MATTERS",
    ratingLabel: "Rating",
    reviewNameLabel: "Your name (or initial)",
    reviewCommentLabel: "Tell us about your experience",
    sendReviewBtn: "Submit review",
    noReviewsYet: "No reviews in this language yet.",
    reviewsCountWord: "reviews",
    viewToursCta: "View tours"
  }
};

/* ---------- Datos del Nombre Calendárico ---------- */
const TONAL_NUMERALS = [
  "", "Ce (1)", "Ome (2)", "Yei (3)", "Nahui (4)", "Macuilli (5)",
  "Chicuace (6)", "Chicome (7)", "Chicuei (8)", "Chiconahui (9)",
  "Mahtlactli (10)", "Mahtlactli once (11)", "Mahtlactli omome (12)", "Mahtlactli omey (13)"
];

const TONAL_SIGNS = [
  { nahuatl: "Cipactli", es: "Lagarto", en: "Crocodile", file: "cipactli.png", desc_es: "Principio creador, fuerza primordial, fertilidad e inicio de nuevos ciclos.", desc_en: "Creative principle, primordial strength, fertility, and new beginnings." },
  { nahuatl: "Ehecatl", es: "Viento", en: "Wind", file: "ehecatl.png", desc_es: "Movimiento, aliento de vida, comunicación, cambio y libertad.", desc_en: "Movement, breath of life, communication, change, and freedom." },
  { nahuatl: "Calli", es: "Casa", en: "House", file: "calli.png", desc_es: "Resguardo, introspección, familia, estabilidad y descanso del espíritu.", desc_en: "Shelter, introspection, family, stability, and rest for the spirit." },
  { nahuatl: "Cuetzpalin", es: "Lagartija", en: "Lizard", file: "cuetzpalin.png", desc_es: "Agilidad, vitalidad, regeneración y energía de abundancia.", desc_en: "Agility, vitality, regeneration, and abundant energy." },
  { nahuatl: "Coatl", es: "Serpiente", en: "Serpent", file: "coatl.png", desc_es: "Sabiduría profunda, intuición, conexión con la tierra y transformación.", desc_en: "Deep wisdom, intuition, connection to the earth, and transformation." },
  { nahuatl: "Miquiztli", es: "Muerte", en: "Death", file: "miquiztli.png", desc_es: "Cierre de ciclos, renacimiento, calma ante los cambios y claridad interior.", desc_en: "Closing of cycles, rebirth, calm through change, and inner clarity." },
  { nahuatl: "Mazatl", es: "Venado", en: "Deer", file: "mazatl.png", desc_es: "Sensibilidad, armonía con la naturaleza, paso firme y búsqueda espiritual.", desc_en: "Sensitivity, harmony with nature, steady path, and spiritual quest." },
  { nahuatl: "Tochtli", es: "Conejo", en: "Rabbit", file: "tochtli.png", desc_es: "Alegría, comunidad, fertilidad, ingenio y disfrute de la vida.", desc_en: "Joy, community, fertility, wit, and appreciation of life." },
  { nahuatl: "Atl", es: "Agua", en: "Water", file: "atl.png", desc_es: "Fluidez, purificación, emociones profundas y capacidad de adaptación.", desc_en: "Fluidity, purification, deep emotions, and adaptability." },
  { nahuatl: "Itzcuintli", es: "Perro", en: "Dog", file: "itzcuintli.png", desc_es: "Lealtad, guía fiel, nobleza, protección y entrega sincera.", desc_en: "Loyalty, faithful guide, nobility, protection, and sincere devotion." },
  { nahuatl: "Ozomatli", es: "Mono", en: "Monkey", file: "ozomatli.png", desc_es: "Arte, juego, creatividad, música, humor y destreza manual.", desc_en: "Art, play, creativity, music, humor, and manual skill." },
  { nahuatl: "Malinalli", es: "Hierba", en: "Grass", file: "malinalli.png", desc_es: "Resistencia, flexibilidad ante la adversidad, sanación y constancia.", desc_en: "Resilience, flexibility through adversity, healing, and perseverance." },
  { nahuatl: "Acatl", es: "Caña", en: "Reed", file: "acatl.png", desc_es: "Rectitud, liderazgo, justicia, crecimiento firme y orientación.", desc_en: "Uprightness, leadership, justice, steady growth, and direction." },
  { nahuatl: "Ocelotl", es: "Jaguar", en: "Jaguar", file: "ocelotl.png", desc_es: "Valentía, fuerza interior, misterio nocturno y protección.", desc_en: "Courage, inner strength, nocturnal mystery, and protection." },
  { nahuatl: "Cuauhtli", es: "Águila", en: "Eagle", file: "cuauhtli.png", desc_es: "Visión elevada, claridad mental, determinación y libertad solar.", desc_en: "Elevated vision, mental clarity, determination, and solar freedom." },
  { nahuatl: "Cozcacuauhtli", es: "Zopilote", en: "Vulture", file: "cozcacuauhtli.png", desc_es: "Sabiduría anciana, paciencia, limpieza energética y larga perspectiva.", desc_en: "Elder wisdom, patience, energetic cleansing, and long perspective." },
  { nahuatl: "Ollin", es: "Movimiento", en: "Movement", file: "ollin.png", desc_es: "Equilibrio en el cambio, energía dinámica, conciencia y acción.", desc_en: "Balance in change, dynamic energy, awareness, and action." },
  { nahuatl: "Tecpatl", es: "Pedernal", en: "Flint", file: "tecpatl.png", desc_es: "La hoja de pedernal es fría, precisa y brillante: no deja espacio a la duda. Tecpatl simboliza la verdad desnuda, el discernimiento y el valor de tomar una decisión clara. Un día para ver las cosas como realmente son y avanzar con honestidad.", desc_en: "The flint blade is cold, precise, and bright: it leaves no room for doubt. Tecpatl symbolizes naked truth, discernment, and the courage to make a clear decision." },
  { nahuatl: "Quiahuitl", es: "Lluvia", en: "Rain", file: "quiahuitl.png", desc_es: "Renovación, sensibilidad, bendición fértil y fuerza purificadora.", desc_en: "Renewal, sensitivity, fertile blessing, and purifying force." },
  { nahuatl: "Xochitl", es: "Flor", en: "Flower", file: "xochitl.png", desc_es: "Belleza, expresión artística, plenitud, afecto y armonía.", desc_en: "Beauty, artistic expression, fullness, affection, and harmony." }
];

const NIGHT_LORDS = [
  "Xiuhteuctli", "Tezcatlipoca", "Piltzintecuhtli", "Centeotl",
  "Mictlantecuhtli", "Chalchiuhtlicue", "Tlazolteotl", "Tepeyollotl", "Tlaloc"
];

const VEINTENAS = [
  "Atlcahualo", "Tlacaxipehualiztli", "Tozoztontli", "Hueytozoztli", "Toxcatl",
  "Etzalcualiztli", "Tecuilhuitontli", "Hueytecuilhuitl", "Tlaxochimaco", "Xocotlhuetzi",
  "Ochpaniztli", "Teotleco", "Tepeilhuitl", "Quecholli", "Panquetzaliztli",
  "Atemoztli", "Tititl", "Izcalli", "Nemontemi"
];

const YEAR_BEARERS = [
  { nahuatl: "Calli", es: "Casa", en: "House" },
  { nahuatl: "Tochtli", es: "Conejo", en: "Rabbit" },
  { nahuatl: "Acatl", es: "Caña", en: "Reed" },
  { nahuatl: "Tecpatl", es: "Pedernal", en: "Flint" }
];

const THEME_PALETTES = {
  cochinilla: { bg: "#5E0B2E", fg: "#FFFFFF", sub: "rgba(255,255,255,0.82)", cell: "rgba(255,255,255,0.09)", border: "rgba(255,255,255,0.28)", invertGlyph: true },
  anil:       { bg: "#1D3557", fg: "#FFFFFF", sub: "rgba(255,255,255,0.82)", cell: "rgba(255,255,255,0.09)", border: "rgba(255,255,255,0.28)", invertGlyph: true },
  pergamino:  { bg: "#F5EFE6", fg: "#241914", sub: "#5C4E46",               cell: "#FFFDF9",                 border: "#C9B9A3",                invertGlyph: false }
};

/* ---------- Estado global ---------- */
const state = {
  lang: localStorage.getItem("hao_lang") || "",
  unlockedRoutes: new Set(JSON.parse(localStorage.getItem("hao_unlocked_routes") || "[]")),
  routes: [],
  activeRoute: null,
  activeStopIndex: 0,
  audio: new Audio(),
  isPlaying: false,
  gpsWatchId: null,
  playedStops: new Set(),
  map: null,
  mapLayer: null,
  currentTonal: null,
  currentTheme: "cochinilla",
  reviews: [],
  statsByRoute: {},
  reviewRating: 5,
  pendingReviewRouteId: null
};

function t(key) {
  const lang = state.lang || "es";
  return (I18N[lang] && I18N[lang][key]) || key;
}

function isRouteUnlocked(routeId) {
  return state.unlockedRoutes.has(String(routeId));
}

function markRouteUnlocked(routeId) {
  state.unlockedRoutes.add(String(routeId));
  localStorage.setItem("hao_unlocked_routes", JSON.stringify([...state.unlockedRoutes]));
}

function whatsappLink(text) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
}

function formatTime(sec) {
  if (!Number.isFinite(sec) || sec < 0) return "00:00";
  const m = Math.floor(sec / 60);
  const s = Math.floor(sec % 60);
  return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
}

function distanceMeters(lat1, lng1, lat2, lng2) {
  const R = 6371000;
  const toRad = (deg) => (deg * Math.PI) / 180;
  const dLat = toRad(lat2 - lat1);
  const dLng = toRad(lng2 - lng1);
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLng / 2) ** 2;
  return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}

/* ---------- Vistas y Menú ---------- */
function showView(viewId) {
  ["view-catalog", "view-tour", "view-calendar", "view-reviews"].forEach((id) => {
    const el = document.getElementById(id);
    if (el) el.classList.toggle("hidden", id !== viewId);
  });
  closeMenu();
  if (viewId !== "view-tour") {
    stopGpsTracking();
    const gpsToggle = document.getElementById("auto-gps-toggle");
    if (gpsToggle) gpsToggle.checked = false;
  } else {
    setTimeout(() => initTourMap(), 120);
  }
}

function openMenu() {
  document.getElementById("menu-backdrop")?.classList.remove("hidden");
  document.getElementById("nav-drawer")?.classList.remove("hidden");
}

function closeMenu() {
  document.getElementById("menu-backdrop")?.classList.add("hidden");
  document.getElementById("nav-drawer")?.classList.add("hidden");
}

function enterApp(lang) {
  state.lang = lang;
  localStorage.setItem("hao_lang", lang);
  document.getElementById("language-gate")?.classList.add("hidden");
  document.getElementById("app-shell")?.classList.remove("hidden");
  applyTranslations();
  fetchRoutes();
}

function applyTranslations() {
  const lang = state.lang || "es";
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.dataset.i18n;
    if (I18N[lang][key]) el.textContent = t(key);
  });

  const toggleBtn = document.getElementById("toggle-lang-btn");
  if (toggleBtn) toggleBtn.textContent = lang === "es" ? "EN" : "ES";

  const podLink = document.getElementById("menu-spotify-podcast");
  if (podLink) podLink.href = SPOTIFY_PODCAST_URL;

  const playLink = document.getElementById("menu-spotify-playlist");
  if (playLink) playLink.href = SPOTIFY_PLAYLIST_URL;

  const waMenu = document.getElementById("menu-whatsapp-cta");
  if (waMenu) {
    waMenu.href = whatsappLink("Hola, necesito ayuda con Hosts around Oaxaca");
    waMenu.innerHTML = `${WHATSAPP_SVG} <span>${t("menuContact")}</span>`;
  }

  renderRoutes();
  if (state.activeRoute) {
    renderTourDetail(state.activeRoute);
    if (isRouteUnlocked(state.activeRoute.id) && state.isPlaying) {
      loadStopAudio(state.activeStopIndex, true);
    }
  }
  if (state.currentTonal) {
    renderTonalResult(state.currentTonal);
  }
  if (!document.getElementById("view-reviews")?.classList.contains("hidden")) {
    renderAllReviewsView();
  }
}

/* ---------- Catálogo de Rutas (solo PUBLICADAS en producción) ---------- */
async function fetchRoutes() {
  const grid = document.getElementById("routes-grid");
  if (grid) grid.innerHTML = `<p style="opacity:0.7;">${t("loadingRoutes")}</p>`;

  try {
    const res = await fetch(`${API_URL}?action=getCatalog&includeDrafts=0`);
    const data = await res.json();
    state.routes = (data && data.ok && Array.isArray(data.routes)) ? data.routes : [];
    renderRoutes();
    await fetchReviews();
    handleReviewUrlParam();
  } catch (err) {
    console.error("Error cargando rutas:", err);
    if (grid) grid.innerHTML = `<p style="color:#A33638;">No se pudieron cargar los recorridos.</p>`;
  }
}

function renderRoutes() {
  const grid = document.getElementById("routes-grid");
  const countBadge = document.getElementById("routes-count");
  if (!grid) return;

  if (countBadge) countBadge.textContent = state.routes.length;
  if (!state.routes.length) {
    grid.innerHTML = `<p>${t("noRoutes")}</p>`;
    return;
  }

  grid.innerHTML = "";
  const lang = state.lang || "es";

  state.routes.forEach((r) => {
    const title = lang === "en" ? (r.title_en || r.title_es) : (r.title_es || r.title_en);
    const subtitle = lang === "en" ? (r.subtitle_en || r.subtitle_es) : (r.subtitle_es || r.subtitle_en);
    const desc = lang === "en" ? (r.desc_en || r.desc_es) : (r.desc_es || r.desc_en);
    const stopsCount = Array.isArray(r.stops) ? r.stops.length : 0;
    const price = lang === "en" ? `$${r.price_usd || 0} USD` : `$${r.price_mxn || 0} MXN`;
    const unlocked = isRouteUnlocked(r.id);

    const coverStyle = r.cover_url && !String(r.cover_url).startsWith("#")
      ? `background-image: linear-gradient(180deg, rgba(20,10,15,0.35), rgba(20,10,15,0.72)), url('${r.cover_url}'); background-size: cover; background-position: center;`
      : `background: radial-gradient(circle at 85% 20%, rgba(245,239,230,0.14) 0%, transparent 45%), linear-gradient(135deg, ${r.cover_url || "#6E1039"} 0%, #3A071E 100%);`;

    const card = document.createElement("article");
    card.className = "route-card";
    card.innerHTML = `
      <div class="route-cover" style="${coverStyle}">
        <div class="route-tags">
          ${r.duration ? `<span class="pill">⏱ ${r.duration}</span>` : ""}
          <span class="pill">${stopsCount} ${t("stops")}</span>
          ${unlocked ? `<span class="pill unlocked">${t("unlockedBadge")}</span>` : ""}
          ${(state.statsByRoute[r.id]?.total || 0) > 0 ? `<span class="route-rating-pill">★ ${state.statsByRoute[r.id].avg} (${state.statsByRoute[r.id].total})</span>` : ""}
        </div>
        <span style="font-size:0.72rem; letter-spacing:0.14em; font-weight:700; opacity:0.9;">HOSTS AROUND OAXACA</span>
      </div>
      <div class="route-body">
        <h3>${title}</h3>
        ${subtitle ? `<div class="route-route-line">${subtitle}</div>` : ""}
        ${desc ? `<p>${desc}</p>` : ""}
        <div class="route-footer">
          <span class="price-tag">${price}</span>
          <div class="route-actions-row">
            <a class="btn-whatsapp" href="${whatsappLink(`Hola, quiero más información sobre ${title}`)}" target="_blank" rel="noopener noreferrer">
              ${WHATSAPP_SVG} <span>${t("moreInfo")}</span>
            </a>
            <button class="btn-primary btn-explore" data-route-id="${r.id}">${t("explore")}</button>
          </div>
        </div>
      </div>
    `;
    grid.appendChild(card);
  });

  grid.querySelectorAll(".btn-explore").forEach((btn) => {
    btn.addEventListener("click", () => {
      const route = state.routes.find((r) => String(r.id) === btn.dataset.routeId);
      if (route) {
        state.activeRoute = route;
        state.activeStopIndex = 0;
        state.playedStops.clear();
        renderTourDetail(route);
        showView("view-tour");
      }
    });
  });
}

function renderTourDetail(route) {
  const lang = state.lang || "es";
  const unlocked = isRouteUnlocked(route.id);

  const headerCard = document.getElementById("tour-header-card");
  if (headerCard) {
    const title = lang === "en" ? (route.title_en || route.title_es) : (route.title_es || route.title_en);
    const desc = lang === "en" ? (route.desc_en || route.desc_es) : (route.desc_es || route.desc_en);
    const transport = lang === "en" ? (route.transport_en || route.transport_es) : (route.transport_es || route.transport_en);
    const courtesy = lang === "en" ? (route.courtesy_en || route.courtesy_es) : (route.courtesy_es || route.courtesy_en);
    const custom = lang === "en" ? (route.custom_en || route.custom_es) : (route.custom_es || route.custom_en);

    headerCard.innerHTML = `
      <h2>${title}</h2>
      <p style="margin-top:6px; color:var(--tinta-suave);">${desc || ""}</p>
      <div class="tour-meta-grid">
        ${route.duration ? `<div class="meta-box"><strong>${t("lblDuration")}</strong>${route.duration}</div>` : ""}
        ${transport ? `<div class="meta-box"><strong>${t("lblTransport")}</strong>${transport}</div>` : ""}
        ${courtesy ? `<div class="meta-box"><strong>${t("lblCourtesies")}</strong>${courtesy}</div>` : ""}
        ${custom ? `<div class="meta-box"><strong>${t("lblCustomizable")}</strong>${custom}</div>` : ""}
      </div>
    `;
  }

  const accessPanel = document.getElementById("access-panel");
  if (accessPanel) {
    if (unlocked) {
      accessPanel.innerHTML = `
        <div>
          <strong>${t("unlockedTitle")}</strong>
          <div style="font-size:0.82rem; opacity:0.88;">${t("unlockedDesc")}</div>
        </div>
        <span class="pill unlocked">${t("unlockedBadge")}</span>
      `;
    } else {
      accessPanel.innerHTML = `
        <div>
          <strong>🔒 ${t("lockedTitle")}</strong>
          <div style="font-size:0.82rem; opacity:0.88;">${t("lockedDesc")}</div>
        </div>
        <button id="open-unlock-modal-btn" class="btn-primary" style="background:#F5EFE6; color:#1D3557;">${t("unlockBtn")}</button>
      `;
      document.getElementById("open-unlock-modal-btn")?.addEventListener("click", () => openUnlockModal(route));
    }
  }

  const stopsList = document.getElementById("stops-list");
  const simButtons = document.getElementById("sim-buttons");
  const stops = route.stops || [];

  if (stopsList) {
    stopsList.innerHTML = "";
    stops.forEach((s, idx) => {
      const name = lang === "en" ? (s.name_en || s.name_es) : (s.name_es || s.name_en);
      const desc = lang === "en" ? (s.desc_en || s.desc_es) : (s.desc_es || s.desc_en);
      const el = document.createElement("div");
      el.className = `stop-item ${idx === state.activeStopIndex ? "active-stop" : ""}`;
      el.innerHTML = `
        <div class="stop-number">${idx + 1}</div>
        <div class="stop-main">
          <h4>${name}</h4>
          <p>${desc || ""}</p>
        </div>
        <button class="stop-play-btn ${unlocked ? "" : "cta-unlock"}" data-idx="${idx}">${unlocked ? "▶" : "🔒"}</button>
      `;
      el.querySelector(".stop-play-btn").addEventListener("click", () => {
        if (!unlocked) {
          openUnlockModal(route);
          return;
        }
        loadStopAudio(idx, true);
      });
      stopsList.appendChild(el);
    });
  }

  if (simButtons) {
    simButtons.innerHTML = "";
    stops.forEach((s, idx) => {
      const b = document.createElement("button");
      b.className = "sim-btn";
      b.textContent = `#${idx + 1}`;
      b.addEventListener("click", () => {
        if (!unlocked) {
          openUnlockModal(route);
          return;
        }
        loadStopAudio(idx, true);
      });
      simButtons.appendChild(b);
    });
  }

  renderTourReviews(route);
}

/* ---------- Modal de desbloqueo y Simulador de Pago ---------- */
function openUnlockModal(route) {
  const modal = document.getElementById("unlock-modal");
  if (!modal) return;
  const lang = state.lang || "es";
  const titleEl = document.getElementById("modal-route-title");
  if (titleEl) titleEl.textContent = lang === "en" ? (route.title_en || route.title_es) : (route.title_es || route.title_en);

  const priceTag = document.getElementById("modal-price-tag");
  if (priceTag) priceTag.textContent = lang === "en" ? `$${route.price_usd || 0} USD` : `$${route.price_mxn || 0} MXN`;

  const fb = document.getElementById("code-feedback");
  if (fb) fb.textContent = "";

  const input = document.getElementById("access-code-input");
  if (input) input.value = "";

  modal.classList.remove("hidden");
}

function closeUnlockModal() {
  document.getElementById("unlock-modal")?.classList.add("hidden");
}

async function redeemAccessCode() {
  if (!state.activeRoute) return;
  const input = document.getElementById("access-code-input");
  const fb = document.getElementById("code-feedback");
  const code = (input?.value || "").trim().toUpperCase();
  if (!code) return;

  if (fb) {
    fb.style.color = "var(--tinta-suave)";
    fb.textContent = t("validatingCode");
  }

  try {
    const url = `${API_URL}?action=validateCode&code=${encodeURIComponent(code)}&route_id=${encodeURIComponent(state.activeRoute.id)}`;
    const res = await fetch(url);
    const data = await res.json();

    if (data && data.ok) {
      if (fb) {
        fb.style.color = "var(--verde-wa)";
        fb.textContent = data.message || "Código activado correctamente.";
      }
      markRouteUnlocked(state.activeRoute.id);
      renderTourDetail(state.activeRoute);
      renderRoutes();
      setTimeout(() => closeUnlockModal(), 900);
    } else {
      if (fb) {
        fb.style.color = "var(--rojo-mural)";
        fb.textContent = (data && data.message) || "Código no válido o inactivo.";
      }
    }
  } catch (err) {
    if (fb) {
      fb.style.color = "var(--rojo-mural)";
      fb.textContent = "Error al validar el código. Intenta de nuevo.";
    }
  }
}

/* ---------- Mapa Leaflet ---------- */
function initTourMap() {
  const mapEl = document.getElementById("tour-map");
  if (!mapEl || !state.activeRoute) return;
  const stops = state.activeRoute.stops || [];
  const first = stops[0];
  const center = first ? [Number(first.lat), Number(first.lng)] : [17.0608, -96.7253];

  if (!state.map) {
    state.map = L.map("tour-map").setView(center, 15);
    L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", { attribution: "&copy; OpenStreetMap" }).addTo(state.map);
    state.mapLayer = L.layerGroup().addTo(state.map);
  } else {
    state.map.setView(center, 15);
    state.map.invalidateSize();
    state.mapLayer.clearLayers();
  }

  stops.forEach((s, idx) => {
    const lat = Number(s.lat);
    const lng = Number(s.lng);
    if (!Number.isFinite(lat) || !Number.isFinite(lng)) return;
    L.circle([lat, lng], { radius: Number(s.radio_m || 25), color: "#5E0B2E", fillOpacity: 0.15 }).addTo(state.mapLayer);
    L.marker([lat, lng]).bindPopup(`${idx + 1}. ${s.name_es || s.id}`).addTo(state.mapLayer);
  });
}

/* ---------- Reproductor de Audio HTML5 ---------- */
function getStopAudioSource(stop) {
  const es = stop.audio_es ? String(stop.audio_es).trim() : "";
  const en = stop.audio_en ? String(stop.audio_en).trim() : "";
  if (state.lang === "en") {
    if (en) return { src: en, notice: "" };
    if (es) return { src: es, notice: t("audioOnlyEs") };
    return { src: "", notice: t("noAudioStop") };
  }
  if (es) return { src: es, notice: "" };
  if (en) return { src: en, notice: t("audioOnlyEn") };
  return { src: "", notice: t("noAudioStop") };
}

function loadStopAudio(index, autoPlay = false) {
  if (!state.activeRoute || !state.activeRoute.stops || !state.activeRoute.stops[index]) return;
  if (!isRouteUnlocked(state.activeRoute.id)) {
    openUnlockModal(state.activeRoute);
    return;
  }

  state.activeStopIndex = index;
  const stop = state.activeRoute.stops[index];
  const { src, notice } = getStopAudioSource(stop);

  const dock = document.getElementById("audio-dock");
  if (dock) {
    dock.classList.remove("hidden");
    document.body.classList.add("dock-open");
  }

  const titleEl = document.getElementById("dock-stop-title");
  if (titleEl) titleEl.textContent = state.lang === "en" ? (stop.name_en || stop.name_es) : (stop.name_es || stop.name_en);

  const subEl = document.getElementById("dock-stop-sub");
  if (subEl) subEl.textContent = notice;

  state.audio.pause();
  state.audio.currentTime = 0;

  if (!src) {
    state.audio.removeAttribute("src");
    state.isPlaying = false;
    updatePlayButton();
    return;
  }

  state.audio.src = src;
  state.audio.load();
  if (autoPlay) {
    state.audio.play().then(() => {
      state.isPlaying = true;
      state.playedStops.add(stop.id);
      updatePlayButton();
    }).catch(() => {});
  } else {
    state.isPlaying = false;
    updatePlayButton();
  }
}

function updatePlayButton() {
  const btn = document.getElementById("dock-play-pause");
  if (btn) btn.textContent = state.isPlaying ? "⏸" : "▶";
}

state.audio.addEventListener("timeupdate", () => {
  const prog = document.getElementById("dock-progress");
  const cur = document.getElementById("dock-current-time");
  const dur = document.getElementById("dock-total-time");
  if (cur) cur.textContent = formatTime(state.audio.currentTime);
  if (dur) dur.textContent = formatTime(state.audio.duration);
  if (prog && state.audio.duration) {
    prog.value = (state.audio.currentTime / state.audio.duration) * 100;
  }
});

state.audio.addEventListener("ended", () => {
  state.isPlaying = false;
  updatePlayButton();
  const stops = state.activeRoute?.stops || [];
  if (stops.length > 0 && state.activeStopIndex === stops.length - 1) {
    document.getElementById("tour-review-prompt")?.classList.remove("hidden");
  }
});

/* ---------- GPS bajo demanda ---------- */
function startGpsTracking() {
  const statusEl = document.getElementById("gps-status-text");
  if (!("geolocation" in navigator)) {
    if (statusEl) statusEl.textContent = t("gpsDenied");
    return;
  }
  if (state.gpsWatchId !== null) return;

  state.gpsWatchId = navigator.geolocation.watchPosition(
    (pos) => {
      const { latitude, longitude, accuracy } = pos.coords;
      if (statusEl) statusEl.textContent = `${t("gpsActive")} ±${Math.round(accuracy)} m`;
      if (!state.activeRoute || !state.activeRoute.stops || state.isPlaying) return;
      if (!isRouteUnlocked(state.activeRoute.id)) return;

      const stops = state.activeRoute.stops;
      for (let i = 0; i < stops.length; i++) {
        const s = stops[i];
        if (state.playedStops.has(s.id)) continue;
        const dist = distanceMeters(latitude, longitude, Number(s.lat), Number(s.lng));
        if (dist <= Number(s.radio_m || 25)) {
          loadStopAudio(i, true);
          break;
        }
      }
    },
    () => { if (statusEl) statusEl.textContent = t("gpsDenied"); },
    { enableHighAccuracy: true, maximumAge: 5000, timeout: 10000 }
  );
}

function stopGpsTracking() {
  if (state.gpsWatchId !== null) {
    navigator.geolocation.clearWatch(state.gpsWatchId);
    state.gpsWatchId = null;
  }
  const statusEl = document.getElementById("gps-status-text");
  if (statusEl) statusEl.textContent = t("gpsStandby");
}

/* ---------- Calculadora del Nombre Calendárico ---------- */
function formatLongDate(day, monthIdx, year, lang) {
  const d = new Date(year, monthIdx, day);
  return d.toLocaleDateString(lang === "en" ? "en-US" : "es-MX", {
    weekday: "long", day: "numeric", month: "long", year: "numeric"
  });
}

function calculateTonalpohualli(day, monthIdx, year, correlation, corrLabel) {
  const target = Date.UTC(year, monthIdx, day);
  // Ancla exacta Alfonso Caso: 7 de junio de 1993 = 4 Calli (índice 2), Trecena 1 Xochitl,
  // Yoaltecuhtli Tlazolteotl (índice 6), Xiuhpohualli 20 Ochpaniztli (veintena 10, día 20)
  const baseDate = Date.UTC(1993, 5, 7);
  const diffDays = Math.floor((target - baseDate) / 86400000);
  const offsets = { caso: 0, nicholson: 0, rodriguez: 1 };
  const total = diffDays + (offsets[correlation] || 0);

  const mod = (n, m) => ((n % m) + m) % m;

  const numIdx = mod(3 + total, 13) + 1;
  const signIdx = mod(2 + total, 20);
  const nightIdx = mod(6 + total, 9);
  const trecenaSignIdx = mod(signIdx - (numIdx - 1), 20);

  const yearOffset = year - 1993;
  const yearNum = mod(6 + yearOffset, 13) + 1;
  const yearBearer = YEAR_BEARERS[mod(0 + yearOffset, 4)];

  const xiuDay = mod(219 + total, 365);
  const vIdx = Math.floor(xiuDay / 20);
  const vDay = (xiuDay % 20) + 1;

  return {
    day, monthIdx, year, corrLabel,
    numIdx,
    numeral: TONAL_NUMERALS[numIdx],
    sign: TONAL_SIGNS[signIdx],
    trecenaSign: TONAL_SIGNS[trecenaSignIdx],
    nightLord: NIGHT_LORDS[nightIdx],
    yearNum,
    yearBearer,
    xiuhpohualli: `${vDay} - ${VEINTENAS[vIdx]}`
  };
}

function renderTonalResult(res) {
  const card = document.getElementById("tonal-result");
  if (!card) return;
  const lang = state.lang || "es";
  const signName = `${res.numIdx} - ${res.sign.nahuatl} (${res.sign[lang] || res.sign.es})`;
  const trecenaLabel = `1 - ${res.trecenaSign.nahuatl} (${res.trecenaSign[lang] || res.trecenaSign.es})`;
  const yearLabel = `${res.yearNum} - ${res.yearBearer.nahuatl} (${res.yearBearer[lang] || res.yearBearer.es})`;

  document.getElementById("tonal-corr-label").textContent = res.corrLabel.toUpperCase();
  document.getElementById("tonal-name").textContent = signName;
  document.getElementById("tonal-selected-date").textContent = formatLongDate(res.day, res.monthIdx, res.year, lang);
  document.getElementById("val-tonalli").textContent = signName;
  document.getElementById("val-trecena").textContent = trecenaLabel;
  document.getElementById("val-xihuitl").textContent = yearLabel;
  document.getElementById("val-yoaltecuhtli").textContent = res.nightLord;
  document.getElementById("val-xiuhpohualli").textContent = res.xiuhpohualli;
  document.getElementById("tonal-meaning").textContent = lang === "en" ? res.sign.desc_en : res.sign.desc_es;
  document.getElementById("tonal-night-desc").textContent = `Yoaltecuhtli: ${res.nightLord}`;

  const imgEl = document.getElementById("tonal-img");
  const fbEl = document.getElementById("tonal-svg-fallback");
  if (imgEl && fbEl) {
    imgEl.onload = () => {
      imgEl.classList.remove("hidden");
      fbEl.classList.add("hidden");
    };
    imgEl.onerror = () => {
      imgEl.classList.add("hidden");
      fbEl.classList.remove("hidden");
      fbEl.innerHTML = `<div style="text-align:center;font-weight:700;line-height:1.1;"><div style="font-size:1.7rem;">${res.numIdx}</div><div style="font-size:0.62rem;letter-spacing:0.08em;">${res.sign.nahuatl.toUpperCase()}</div></div>`;
    };
    imgEl.src = `img/signos/${res.sign.file}`;
    imgEl.alt = res.sign.nahuatl;
  }

  card.classList.remove("hidden");
  card.scrollIntoView({ behavior: "smooth", block: "start" });
}

/* ---------- Tarjeta PNG instagrameable (1080x1350) ---------- */
function loadImageSafe(src) {
  return new Promise((resolve) => {
    const img = new Image();
    img.crossOrigin = "anonymous";
    img.onload = () => resolve(img);
    img.onerror = () => resolve(null);
    img.src = src;
  });
}

function wrapCanvasText(ctx, text, x, y, maxWidth, lineHeight) {
  const words = text.split(" ");
  let line = "";
  let curY = y;
  for (let i = 0; i < words.length; i++) {
    const testLine = line + words[i] + " ";
    if (ctx.measureText(testLine).width > maxWidth && i > 0) {
      ctx.fillText(line.trim(), x, curY);
      line = words[i] + " ";
      curY += lineHeight;
    } else {
      line = testLine;
    }
  }
  if (line.trim()) ctx.fillText(line.trim(), x, curY);
  return curY;
}

async function generateShareCardBlob() {
  const res = state.currentTonal;
  if (!res) return null;
  const lang = state.lang || "es";
  const pal = THEME_PALETTES[state.currentTheme] || THEME_PALETTES.cochinilla;

  const W = 1080;
  const H = 1350;
  const canvas = document.createElement("canvas");
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext("2d");

  ctx.fillStyle = pal.bg;
  ctx.fillRect(0, 0, W, H);

  ctx.strokeStyle = pal.border;
  ctx.lineWidth = 3;
  ctx.strokeRect(48, 48, W - 96, H - 96);

  ctx.textAlign = "center";
  ctx.fillStyle = pal.fg;
  ctx.font = "600 28px 'Plus Jakarta Sans', system-ui, sans-serif";
  ctx.fillText(res.corrLabel.toUpperCase(), W / 2, 130);

  const mainTitle = `${res.numIdx} - ${res.sign.nahuatl} (${res.sign[lang] || res.sign.es})`;
  ctx.font = "700 72px 'Cormorant Garamond', Georgia, serif";
  ctx.fillText(mainTitle, W / 2, 222);

  ctx.fillStyle = pal.sub;
  ctx.font = "500 32px 'Plus Jakarta Sans', system-ui, sans-serif";
  ctx.fillText(formatLongDate(res.day, res.monthIdx, res.year, lang), W / 2, 282);

  const cx = W / 2;
  const cy = 435;
  const radius = 102;
  ctx.beginPath();
  ctx.arc(cx, cy, radius, 0, Math.PI * 2);
  ctx.fillStyle = pal.cell;
  ctx.fill();
  ctx.lineWidth = 3;
  ctx.strokeStyle = pal.border;
  ctx.stroke();

  const glyphImg = await loadImageSafe(`img/signos/${res.sign.file}`);
  if (glyphImg) {
    const tmp = document.createElement("canvas");
    const size = 156;
    tmp.width = size;
    tmp.height = size;
    const tctx = tmp.getContext("2d");
    tctx.drawImage(glyphImg, 0, 0, size, size);
    if (pal.invertGlyph) {
      tctx.globalCompositeOperation = "source-in";
      tctx.fillStyle = "#FFFFFF";
      tctx.fillRect(0, 0, size, size);
    }
    ctx.drawImage(tmp, cx - size / 2, cy - size / 2);
  } else {
    ctx.fillStyle = pal.fg;
    ctx.font = "700 68px 'Cormorant Garamond', Georgia, serif";
    ctx.fillText(String(res.numIdx), cx, cy + 12);
    ctx.font = "600 22px 'Plus Jakarta Sans', system-ui, sans-serif";
    ctx.fillText(res.sign.nahuatl.toUpperCase(), cx, cy + 52);
  }

  const drawBox = (x, y, w, h, label, value) => {
    ctx.fillStyle = pal.cell;
    ctx.fillRect(x, y, w, h);
    ctx.strokeStyle = pal.border;
    ctx.lineWidth = 2;
    ctx.strokeRect(x, y, w, h);
    ctx.fillStyle = pal.sub;
    ctx.font = "600 22px 'Plus Jakarta Sans', system-ui, sans-serif";
    ctx.fillText(label.toUpperCase(), x + w / 2, y + 42);
    ctx.fillStyle = pal.fg;
    ctx.font = "700 36px 'Cormorant Garamond', Georgia, serif";
    ctx.fillText(value, x + w / 2, y + 92);
  };

  const bxLeft = 96;
  const bw = 428;
  const gap = 32;
  const bh = 122;
  const trecenaVal = `1 - ${res.trecenaSign.nahuatl} (${res.trecenaSign[lang] || res.trecenaSign.es})`;
  const xihuitlVal = `${res.yearNum} - ${res.yearBearer.nahuatl} (${res.yearBearer[lang] || res.yearBearer.es})`;

  drawBox(bxLeft, 595, bw, bh, "TONALLI", mainTitle);
  drawBox(bxLeft + bw + gap, 595, bw, bh, "TRECENA", trecenaVal);
  drawBox(bxLeft, 738, bw, bh, "XIHUITL", xihuitlVal);
  drawBox(bxLeft + bw + gap, 738, bw, bh, "YOALTECUHTLI", res.nightLord);
  drawBox(bxLeft, 881, bw * 2 + gap, bh, "XIUHPOHUALLI", res.xiuhpohualli);

  ctx.fillStyle = pal.fg;
  ctx.font = "400 30px 'Cormorant Garamond', Georgia, serif";
  const meaning = lang === "en" ? res.sign.desc_en : res.sign.desc_es;
  wrapCanvasText(ctx, meaning, W / 2, 1075, W - 210, 42);

  const logoImg = await loadImageSafe("img/host-around-oaxaca-violeta.png");
  if (logoImg) {
    const lw = 210;
    const lh = (logoImg.height / logoImg.width) * lw;
    const tmpLogo = document.createElement("canvas");
    tmpLogo.width = lw;
    tmpLogo.height = lh;
    const lctx = tmpLogo.getContext("2d");
    lctx.drawImage(logoImg, 0, 0, lw, lh);
    if (pal.invertGlyph) {
      lctx.globalCompositeOperation = "source-in";
      lctx.fillStyle = "#FFFFFF";
      lctx.fillRect(0, 0, lw, lh);
    }
    ctx.drawImage(tmpLogo, 96, H - lh - 78);
  } else {
    ctx.textAlign = "left";
    ctx.fillStyle = pal.fg;
    ctx.font = "700 34px 'Cormorant Garamond', Georgia, serif";
    ctx.fillText("Hosts around Oaxaca", 96, H - 96);
  }

  ctx.textAlign = "right";
  ctx.fillStyle = pal.fg;
  ctx.font = "600 26px 'Plus Jakarta Sans', system-ui, sans-serif";
  ctx.fillText("IG @gabrielrendonmx", W - 96, H - 96);

  return new Promise((resolve) => canvas.toBlob(resolve, "image/png"));
}

async function shareOrDownloadTonalCard() {
  const blob = await generateShareCardBlob();
  if (!blob) return;
  const file = new File([blob], "nombre-calendarico-oaxaca.png", { type: "image/png" });

  if (navigator.canShare && navigator.canShare({ files: [file] })) {
    try {
      await navigator.share({
        title: "Hosts around Oaxaca",
        text: "Mi nombre calendárico en Hosts around Oaxaca",
        files: [file]
      });
      return;
    } catch (_) {}
  }

  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = "nombre-calendarico-oaxaca.png";
  a.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

/* ---------- Reseñas ---------- */
async function fetchReviews() {
  try {
    const res = await fetch(`${API_URL}?action=getReviews&includePending=0`);
    const data = await res.json();
    if (data && data.ok) {
      state.reviews = Array.isArray(data.reviews) ? data.reviews : [];
      state.statsByRoute = data.statsByRoute || {};
      renderRoutes();
      if (state.activeRoute) renderTourReviews(state.activeRoute);
      populateReviewsFilter();
    }
  } catch (err) {
    console.error("Error cargando reseñas:", err);
  }
}

function formatStars(n) {
  const full = Math.min(5, Math.max(1, Math.round(Number(n) || 5)));
  return "★".repeat(full) + "☆".repeat(5 - full);
}

function renderTourReviews(route) {
  const summaryEl = document.getElementById("tour-reviews-summary");
  const listEl = document.getElementById("tour-reviews-list");
  const openBtn = document.getElementById("open-review-btn");
  if (!summaryEl || !listEl || !route) return;

  const lang = state.lang || "es";
  const st = state.statsByRoute[route.id] || { total: 0, avg: 0, es: 0, en: 0 };

  if (st.total > 0) {
    summaryEl.textContent = `★ ${st.avg} / 5 · ${st.total} ${t("reviewsCountWord")}`;
  } else {
    summaryEl.textContent = t("noReviewsYet");
  }

  if (openBtn) {
    openBtn.classList.toggle("hidden", !isRouteUnlocked(route.id));
  }

  const filtered = state.reviews.filter(
    (rv) => rv.route_id === route.id && (rv.idioma || "es") === lang
  );

  if (!filtered.length) {
    listEl.innerHTML = `<p style="font-size:0.86rem;color:var(--tinta-suave);">${t("noReviewsYet")}</p>`;
    return;
  }

  listEl.innerHTML = filtered.map((rv) => `
    <article class="review-card">
      <div class="review-card-top">
        <span class="review-author">${rv.nombre}</span>
        <span class="review-stars">${formatStars(rv.calificacion)}</span>
      </div>
      <div class="review-meta">${rv.fecha ? String(rv.fecha).slice(0, 10) : ""}</div>
      <p class="review-text">${rv.comentario}</p>
    </article>
  `).join("");
}

function populateReviewsFilter() {
  const sel = document.getElementById("reviews-filter-route");
  if (!sel) return;
  const lang = state.lang || "es";
  const currentVal = sel.value || "ALL";
  const opts = state.routes.map((r) => {
    const title = lang === "en" ? (r.title_en || r.title_es) : (r.title_es || r.title_en);
    return `<option value="${r.id}">${title}</option>`;
  }).join("");
  sel.innerHTML = `<option value="ALL">${t("allRoutesOpt")}</option>${opts}`;
  sel.value = currentVal;
}

function renderAllReviewsView() {
  const listEl = document.getElementById("all-reviews-list");
  const summaryEl = document.getElementById("all-reviews-summary");
  const filterRoute = document.getElementById("reviews-filter-route")?.value || "ALL";
  if (!listEl || !summaryEl) return;

  const lang = state.lang || "es";

  const globalPool = filterRoute === "ALL"
    ? state.reviews
    : state.reviews.filter((rv) => rv.route_id === filterRoute);

  if (globalPool.length > 0) {
    const avg = (globalPool.reduce((acc, r) => acc + Number(r.calificacion || 5), 0) / globalPool.length).toFixed(1);
    summaryEl.textContent = `★ ${avg} / 5 · ${globalPool.length} ${t("reviewsCountWord")}`;
  } else {
    summaryEl.textContent = t("noReviewsYet");
  }

  const visible = globalPool.filter((rv) => (rv.idioma || "es") === lang);
  if (!visible.length) {
    listEl.innerHTML = `<p style="color:var(--tinta-suave);">${t("noReviewsYet")}</p>`;
    return;
  }

  listEl.innerHTML = visible.map((rv) => {
    const route = state.routes.find((r) => String(r.id) === String(rv.route_id));
    const rTitle = route ? (lang === "en" ? (route.title_en || route.title_es) : (route.title_es || route.title_en)) : rv.route_id;
    return `
      <article class="review-card">
        <div class="review-card-top">
          <span class="review-author">${rv.nombre}</span>
          <span class="review-stars">${formatStars(rv.calificacion)}</span>
        </div>
        <div class="review-meta">${rTitle}${rv.fecha ? " · " + String(rv.fecha).slice(0, 10) : ""}</div>
        <p class="review-text">${rv.comentario}</p>
      </article>
    `;
  }).join("");
}

function openReviewModal(routeId) {
  const route = state.routes.find((r) => String(r.id) === String(routeId)) || state.activeRoute;
  if (!route) return;
  state.pendingReviewRouteId = route.id;
  state.reviewRating = 5;
  const lang = state.lang || "es";
  const titleEl = document.getElementById("review-modal-route-title");
  if (titleEl) titleEl.textContent = lang === "en" ? (route.title_en || route.title_es) : (route.title_es || route.title_en);
  const fb = document.getElementById("review-feedback");
  if (fb) fb.textContent = "";
  document.getElementById("review-form")?.reset();
  updateStarPickerUI(5);
  document.getElementById("review-modal")?.classList.remove("hidden");
}

function closeReviewModal() {
  document.getElementById("review-modal")?.classList.add("hidden");
}

function updateStarPickerUI(val) {
  document.querySelectorAll("#star-rating-picker .star-btn").forEach((b) => {
    b.classList.toggle("active", Number(b.dataset.star) <= val);
  });
}

function handleReviewUrlParam() {
  const params = new URLSearchParams(window.location.search);
  const revRoute = params.get("review");
  const langParam = params.get("lang");
  if (langParam === "es" || langParam === "en") {
    state.lang = langParam;
    localStorage.setItem("hao_lang", langParam);
    applyTranslations();
  }
  if (revRoute) {
    const found = state.routes.find((r) => String(r.id) === String(revRoute));
    if (found) {
      state.activeRoute = found;
      renderTourDetail(found);
      showView("view-tour");
      setTimeout(() => openReviewModal(found.id), 250);
    }
  }
}

/* ---------- Inicialización ---------- */
document.addEventListener("DOMContentLoaded", () => {
  document.querySelectorAll("[data-select-lang]").forEach((btn) => {
    btn.addEventListener("click", () => enterApp(btn.dataset.selectLang));
  });

  if (state.lang) {
    enterApp(state.lang);
  }

  document.getElementById("toggle-lang-btn")?.addEventListener("click", () => {
    state.lang = state.lang === "es" ? "en" : "es";
    localStorage.setItem("hao_lang", state.lang);
    applyTranslations();
  });

  document.getElementById("open-menu-btn")?.addEventListener("click", openMenu);
  document.getElementById("close-menu-btn")?.addEventListener("click", closeMenu);
  document.getElementById("menu-backdrop")?.addEventListener("click", closeMenu);
  document.getElementById("nav-home")?.addEventListener("click", () => showView("view-catalog"));
  document.getElementById("menu-tours")?.addEventListener("click", () => showView("view-catalog"));
  document.getElementById("menu-calendar")?.addEventListener("click", () => showView("view-calendar"));
  document.getElementById("back-to-catalog")?.addEventListener("click", () => showView("view-catalog"));
  document.getElementById("back-from-cal")?.addEventListener("click", () => showView("view-catalog"));
  document.getElementById("tonal-view-tours-btn")?.addEventListener("click", () => showView("view-catalog"));

  const gpsToggle = document.getElementById("auto-gps-toggle");
  if (gpsToggle) {
    gpsToggle.checked = false;
    gpsToggle.addEventListener("change", (e) => {
      if (e.target.checked) {
        if (state.activeRoute && !isRouteUnlocked(state.activeRoute.id)) {
          e.target.checked = false;
          openUnlockModal(state.activeRoute);
          return;
        }
        startGpsTracking();
      } else {
        stopGpsTracking();
      }
    });
  }

  document.getElementById("close-modal-btn")?.addEventListener("click", closeUnlockModal);
  document.getElementById("redeem-code-btn")?.addEventListener("click", redeemAccessCode);

  document.querySelectorAll(".modal-tabs .tab-btn").forEach((tab) => {
    tab.addEventListener("click", () => {
      document.querySelectorAll(".modal-tabs .tab-btn").forEach((tBtn) => tBtn.classList.remove("active"));
      tab.classList.add("active");
      const target = tab.dataset.tab;
      document.getElementById("tab-code")?.classList.toggle("hidden", target !== "code");
      document.getElementById("tab-pay")?.classList.toggle("hidden", target !== "pay");
    });
  });

  document.querySelectorAll("[data-sim-pay]").forEach((btn) => {
    btn.addEventListener("click", () => {
      if (!state.activeRoute) return;
      markRouteUnlocked(state.activeRoute.id);
      renderTourDetail(state.activeRoute);
      renderRoutes();
      alert(t("simPayOk"));
      closeUnlockModal();
    });
  });

  document.getElementById("dock-play-pause")?.addEventListener("click", () => {
    if (!state.audio.src) return;
    if (state.isPlaying) {
      state.audio.pause();
      state.isPlaying = false;
    } else {
      state.audio.play().then(() => { state.isPlaying = true; updatePlayButton(); });
    }
    updatePlayButton();
  });

  document.getElementById("dock-prev")?.addEventListener("click", () => {
    if (state.activeStopIndex > 0) loadStopAudio(state.activeStopIndex - 1, true);
  });

  document.getElementById("dock-next")?.addEventListener("click", () => {
    const stops = state.activeRoute?.stops || [];
    if (state.activeStopIndex < stops.length - 1) loadStopAudio(state.activeStopIndex + 1, true);
  });

  document.getElementById("dock-close-btn")?.addEventListener("click", () => {
    state.audio.pause();
    state.isPlaying = false;
    document.getElementById("audio-dock")?.classList.add("hidden");
    document.body.classList.remove("dock-open");
  });

  document.getElementById("dock-progress")?.addEventListener("input", (e) => {
    if (state.audio.duration) {
      state.audio.currentTime = (e.target.value / 100) * state.audio.duration;
    }
  });

  document.getElementById("tonal-form")?.addEventListener("submit", (e) => {
    e.preventDefault();
    const day = Number(document.getElementById("cal-day").value);
    const monthIdx = Number(document.getElementById("cal-month").value);
    const year = Number(document.getElementById("cal-year").value);
    const corrSel = document.getElementById("cal-correlation");
    const corrKey = corrSel.value;
    const corrLabel = corrSel.options[corrSel.selectedIndex].text;

    const result = calculateTonalpohualli(day, monthIdx, year, corrKey, corrLabel);
    state.currentTonal = result;
    renderTonalResult(result);
  });

  document.querySelectorAll(".swatch-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".swatch-btn").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      state.currentTheme = btn.dataset.theme;
      const card = document.getElementById("tonal-result");
      if (card) card.className = `tonal-result-card theme-${btn.dataset.theme}`;
    });
  });

  document.getElementById("share-card-btn")?.addEventListener("click", shareOrDownloadTonalCard);

  document.getElementById("menu-reviews")?.addEventListener("click", () => {
    populateReviewsFilter();
    renderAllReviewsView();
    showView("view-reviews");
  });
  document.getElementById("back-from-reviews")?.addEventListener("click", () => showView("view-catalog"));
  document.getElementById("reviews-filter-route")?.addEventListener("change", renderAllReviewsView);

  document.getElementById("open-review-btn")?.addEventListener("click", () => {
    if (state.activeRoute) openReviewModal(state.activeRoute.id);
  });
  document.getElementById("prompt-write-review-btn")?.addEventListener("click", () => {
    if (state.activeRoute) openReviewModal(state.activeRoute.id);
  });
  document.getElementById("close-review-modal-btn")?.addEventListener("click", closeReviewModal);

  document.querySelectorAll("#star-rating-picker .star-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.reviewRating = Number(btn.dataset.star);
      updateStarPickerUI(state.reviewRating);
    });
  });

  document.getElementById("review-form")?.addEventListener("submit", async (e) => {
    e.preventDefault();
    const fb = document.getElementById("review-feedback");
    const routeId = state.pendingReviewRouteId || state.activeRoute?.id;
    const nombre = document.getElementById("review-name-input").value.trim();
    const comentario = document.getElementById("review-comment-input").value.trim();
    if (!routeId || !nombre || !comentario) return;

    if (fb) {
      fb.style.color = "var(--tinta-suave)";
      fb.textContent = "...";
    }
    try {
      const res = await fetch(API_URL, {
        method: "POST",
        body: JSON.stringify({
          action: "saveReview",
          route_id: routeId,
          nombre: nombre,
          calificacion: state.reviewRating,
          comentario: comentario,
          idioma: state.lang || "es"
        })
      });
      const data = await res.json();
      if (data && data.ok) {
        if (fb) {
          fb.style.color = "var(--verde-wa)";
          fb.textContent = data.message;
        }
        document.getElementById("tour-review-prompt")?.classList.add("hidden");
        setTimeout(closeReviewModal, 1400);
      } else {
        if (fb) {
          fb.style.color = "var(--rojo-mural)";
          fb.textContent = (data && data.message) || "Error";
        }
      }
    } catch (err) {
      if (fb) {
        fb.style.color = "var(--rojo-mural)";
        fb.textContent = "Error de conexión.";
      }
    }
  });
});
