/**
 * Hosts around Oaxaca — app.js
 * Conectado a index.html y Google Sheets (Apps Script).
 */

const API_URL = "https://script.google.com/macros/s/AKfycbxcMwxHXitdqj5Mwc0IfWnZyHpoKpM6yC7BBtZCo_I2eRDF39xtxMlqcZh-d40tuqv-/exec";
const WHATSAPP_NUMBER = "529510000000"; // Cambia por el número real de Gabriel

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
    gpsStandby: "GPS en espera • Toca una parada o simula tu ubicación",
    autoPlayGps: "Auto-Audio GPS",
    simLabel: "Simulador de llegada GPS (Demo):",
    stopsHeading: "Paradas del Recorrido",
    moreInfo: "Más información",
    explore: "Explorar →",
    loadingRoutes: "Cargando recorridos...",
    noRoutes: "No hay recorridos disponibles por el momento.",
    stops: "paradas",
    audioOnlyEs: "Audio disponible solo en español",
    audioOnlyEn: "Audio disponible solo en inglés",
    noAudioStop: "Esta parada aún no tiene audio cargado.",
    gpsActive: "GPS activo — precisión:",
    gpsDenied: "Permiso de ubicación denegado."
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
    gpsStandby: "GPS standby • Tap a stop or simulate your location",
    autoPlayGps: "Auto-Audio GPS",
    simLabel: "GPS arrival simulator (Demo):",
    stopsHeading: "Tour Stops",
    moreInfo: "More info",
    explore: "Explore →",
    loadingRoutes: "Loading tours...",
    noRoutes: "No tours available at the moment.",
    stops: "stops",
    audioOnlyEs: "Audio available in Spanish only",
    audioOnlyEn: "Audio available in English only",
    noAudioStop: "This stop doesn't have an audio file yet.",
    gpsActive: "GPS active — accuracy:",
    gpsDenied: "Location permission denied."
  }
};

const state = {
  lang: localStorage.getItem("hao_lang") || "",
  routes: [],
  activeRoute: null,
  activeStopIndex: 0,
  audio: new Audio(),
  isPlaying: false,
  gpsWatchId: null,
  playedStops: new Set(),
  map: null,
  mapLayer: null
};

function t(key) {
  const lang = state.lang || "es";
  return (I18N[lang] && I18N[lang][key]) || key;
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
  ["view-catalog", "view-tour", "view-calendar"].forEach((id) => {
    const el = document.getElementById(id);
    if (el) el.classList.toggle("hidden", id !== viewId);
  });
  closeMenu();
  if (viewId === "view-tour") {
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

  const waMenu = document.getElementById("menu-whatsapp-cta");
  if (waMenu) {
    waMenu.href = whatsappLink("Hola, necesito ayuda con Hosts around Oaxaca");
    waMenu.innerHTML = `${WHATSAPP_SVG} <span>${t("menuContact")}</span>`;
  }

  renderRoutes();
  if (state.activeRoute) {
    renderTourDetail(state.activeRoute);
    const wasPlaying = state.isPlaying;
    loadStopAudio(state.activeStopIndex, wasPlaying);
  }
}

/* ---------- Catálogo de Rutas ---------- */
async function fetchRoutes() {
  const grid = document.getElementById("routes-grid");
  if (grid) grid.innerHTML = `<p style="opacity:0.7;">${t("loadingRoutes")}</p>`;

  try {
    const res = await fetch(`${API_URL}?action=getCatalog&includeDrafts=1`);
    const data = await res.json();
    state.routes = (data && data.ok && Array.isArray(data.routes)) ? data.routes : [];
    renderRoutes();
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
  const headerCard = document.getElementById("tour-header-card");
  if (headerCard) {
    const title = lang === "en" ? (route.title_en || route.title_es) : (route.title_es || route.title_en);
    const desc = lang === "en" ? (route.desc_en || route.desc_es) : (route.desc_es || route.desc_en);
    headerCard.innerHTML = `
      <h2>${title}</h2>
      <p style="margin-top:6px; color:var(--tinta-suave);">${desc || ""}</p>
      <div class="tour-meta-grid">
        ${route.duration ? `<div class="meta-box"><strong>⏱ Duración</strong>${route.duration}</div>` : ""}
        ${route.transport_es ? `<div class="meta-box"><strong>🚐 Transporte</strong>${lang === "en" ? (route.transport_en || route.transport_es) : route.transport_es}</div>` : ""}
        ${route.courtesy_es ? `<div class="meta-box"><strong>🎧 Cortesías</strong>${lang === "en" ? (route.courtesy_en || route.courtesy_es) : route.courtesy_es}</div>` : ""}
        ${route.custom_es ? `<div class="meta-box"><strong>✨ Ritmo</strong>${lang === "en" ? (route.custom_en || route.custom_es) : route.custom_es}</div>` : ""}
      </div>
    `;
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
        <button class="stop-play-btn" data-idx="${idx}">▶</button>
      `;
      el.querySelector(".stop-play-btn").addEventListener("click", () => loadStopAudio(idx, true));
      stopsList.appendChild(el);
    });
  }

  if (simButtons) {
    simButtons.innerHTML = "";
    stops.forEach((s, idx) => {
      const b = document.createElement("button");
      b.className = "sim-btn";
      b.textContent = `#${idx + 1}`;
      b.addEventListener("click", () => loadStopAudio(idx, true));
      simButtons.appendChild(b);
    });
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
});

/* ---------- GPS en vivo ---------- */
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
      const autoCheck = document.getElementById("auto-gps-toggle");
      if (autoCheck && !autoCheck.checked) return;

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

/* ---------- Inicialización ---------- */
document.addEventListener("DOMContentLoaded", () => {
  // Botones de la pantalla inicial de idioma
  document.querySelectorAll("[data-select-lang]").forEach((btn) => {
    btn.addEventListener("click", () => enterApp(btn.dataset.selectLang));
  });

  // Si ya eligió idioma antes, entra directo
  if (state.lang) {
    enterApp(state.lang);
  }

  // Botón cambiar idioma en el encabezado
  document.getElementById("toggle-lang-btn")?.addEventListener("click", () => {
    state.lang = state.lang === "es" ? "en" : "es";
    localStorage.setItem("hao_lang", state.lang);
    applyTranslations();
  });

  // Menú lateral y navegación
  document.getElementById("open-menu-btn")?.addEventListener("click", openMenu);
  document.getElementById("close-menu-btn")?.addEventListener("click", closeMenu);
  document.getElementById("menu-backdrop")?.addEventListener("click", closeMenu);
  document.getElementById("nav-home")?.addEventListener("click", () => showView("view-catalog"));
  document.getElementById("menu-tours")?.addEventListener("click", () => showView("view-catalog"));
  document.getElementById("menu-calendar")?.addEventListener("click", () => showView("view-calendar"));
  document.getElementById("back-to-catalog")?.addEventListener("click", () => showView("view-catalog"));
  document.getElementById("back-from-cal")?.addEventListener("click", () => showView("view-catalog"));

  // Controles del reproductor flotante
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

  // Selector de temas en Nombre Calendárico
  document.querySelectorAll(".swatch-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".swatch-btn").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      const card = document.getElementById("tonal-result");
      if (card) {
        card.className = `tonal-result-card theme-${btn.dataset.theme}`;
      }
    });
  });

  startGpsTracking();
});
