/**
 * Hosts around Oaxaca — app.js
 * Conectado a Google Sheets vía Google Apps Script.
 * Reproductor HTML5 real (reinicio a 0:00 al cambiar idioma) + GPS en vivo con geovallas.
 */

const API_URL = "https://script.google.com/macros/s/AKfycbxcMwxHXitdqj5Mwc0IfWnZyHpoKpM6yC7BBtZCo_I2eRDF39xtxMlqcZh-d40tuqv-/exec";

const WHATSAPP_NUMBER = "529510000000"; // Cambia por el número real de Gabriel
const WHATSAPP_SVG = `<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91C21.95 6.45 17.5 2 12.04 2zm5.82 14.12c-.24.68-1.42 1.3-1.95 1.38-.5.07-1.13.1-1.83-.12-.43-.14-.98-.32-1.69-.62-2.98-1.29-4.92-4.3-5.07-4.5-.15-.2-1.21-1.61-1.21-3.07 0-1.46.76-2.18 1.03-2.47.27-.29.6-.36.8-.36h.58c.19 0 .44-.07.68.52.24.59.84 2.05.91 2.2.07.15.12.32.02.52-.1.2-.15.32-.29.49-.15.17-.31.38-.44.51-.15.15-.3.31-.13.61.17.29.77 1.27 1.65 2.06 1.13 1.01 2.09 1.32 2.38 1.47.29.15.46.12.63-.07.17-.2.73-.85.92-1.14.2-.29.39-.24.66-.15.27.1 1.71.81 2 .95.29.15.49.22.56.34.07.12.07.7-.17 1.38z"/></svg>`;

const I18N = {
  es: {
    menuTours: "Recorridos",
    menuCalendar: "Nombre Calendárico",
    menuPodcast: "Podcast en Spotify",
    menuPlaylist: "Playlist",
    menuContact: "Contáctanos",
    moreInfo: "Más información",
    explore: "Explorar →",
    loadingRoutes: "Cargando recorridos...",
    noRoutes: "No hay recorridos disponibles por el momento.",
    audioOnlyEs: "Audio disponible solo en español",
    audioOnlyEn: "Audio disponible solo en inglés",
    noAudioStop: "Esta parada aún no tiene audio cargado.",
    gpsActive: "GPS activo — precisión:",
    gpsDenied: "Permiso de ubicación denegado.",
    stops: "paradas"
  },
  en: {
    menuTours: "Tours",
    menuCalendar: "Calendar Name",
    menuPodcast: "Spotify Podcast",
    menuPlaylist: "Playlist",
    menuContact: "Contact us",
    moreInfo: "More info",
    explore: "Explore →",
    loadingRoutes: "Loading tours...",
    noRoutes: "No tours available at the moment.",
    audioOnlyEs: "Audio available in Spanish only",
    audioOnlyEn: "Audio available in English only",
    noAudioStop: "This stop doesn't have an audio file yet.",
    gpsActive: "GPS active — accuracy:",
    gpsDenied: "Location permission denied.",
    stops: "stops"
  }
};

const state = {
  lang: localStorage.getItem("hao_lang") || "es",
  routes: [],
  activeRoute: null,
  activeStopIndex: 0,
  audio: new Audio(),
  isPlaying: false,
  gpsWatchId: null,
  playedStops: new Set()
};

function t(key) {
  return (I18N[state.lang] && I18N[state.lang][key]) || key;
}

function whatsappLink(text) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
}

/* Fórmula Haversine: distancia en metros entre dos coordenadas GPS */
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

function formatTime(sec) {
  if (!Number.isFinite(sec) || sec < 0) return "0:00";
  const m = Math.floor(sec / 60);
  const s = Math.floor(sec % 60);
  return `${m}:${String(s).padStart(2, "0")}`;
}

/* ---------- 1. Carga dinámica de rutas desde Google Sheets ---------- */
async function fetchRoutes() {
  const listEl = document.getElementById("routes-list");
  if (listEl) listEl.innerHTML = `<p style="opacity:0.7;">${t("loadingRoutes")}</p>`;

  try {
    const res = await fetch(`${API_URL}?action=getCatalog&includeDrafts=1`);
    const data = await res.json();
    state.routes = (data && data.ok && Array.isArray(data.routes)) ? data.routes : [];
    renderRoutes();
  } catch (err) {
    console.error("Error cargando rutas:", err);
    if (listEl) listEl.innerHTML = `<p style="color:#A33638;">No se pudieron cargar los recorridos.</p>`;
  }
}

function renderRoutes() {
  const listEl = document.getElementById("routes-list");
  if (!listEl) return;

  if (!state.routes.length) {
    listEl.innerHTML = `<p>${t("noRoutes")}</p>`;
    return;
  }

  listEl.innerHTML = "";
  const countBadge = document.getElementById("routes-count");
  if (countBadge) countBadge.textContent = state.routes.length;

  state.routes.forEach((r) => {
    const title = state.lang === "en" ? (r.title_en || r.title_es) : (r.title_es || r.title_en);
    const subtitle = state.lang === "en" ? (r.subtitle_en || r.subtitle_es) : (r.subtitle_es || r.subtitle_en);
    const desc = state.lang === "en" ? (r.desc_en || r.desc_es) : (r.desc_es || r.desc_en);
    const stopsCount = Array.isArray(r.stops) ? r.stops.length : 0;
    const price = state.lang === "en" ? `$${r.price_usd || 0} USD` : `$${r.price_mxn || 0} MXN`;

    const coverStyle = r.cover_url && !String(r.cover_url).startsWith("#")
      ? `background-image: linear-gradient(180deg, rgba(20,10,15,0.35), rgba(20,10,15,0.72)), url('${r.cover_url}'); background-size: cover; background-position: center;`
      : `background: radial-gradient(circle at 85% 20%, rgba(245,239,230,0.14) 0%, transparent 45%), linear-gradient(135deg, ${r.cover_url || "#6E1039"} 0%, #3A071E 100%);`;

    const card = document.createElement("article");
    card.className = "route-card";
    card.innerHTML = `
      <div class="route-cover" style="${coverStyle}">
        <div class="route-badges">
          ${r.duration ? `<span class="badge">⏱ ${r.duration}</span>` : ""}
          <span class="badge">${stopsCount} ${t("stops")}</span>
        </div>
        <span class="route-brand">HOSTS AROUND OAXACA</span>
      </div>
      <div class="route-body">
        <h3>${title}</h3>
        ${subtitle ? `<p class="route-subtitle">${subtitle}</p>` : ""}
        ${desc ? `<p class="route-desc">${desc}</p>` : ""}
        <div class="route-footer">
          <span class="route-price">${price}</span>
          <div class="route-actions">
            <a class="btn-wa" href="${whatsappLink(`Hola, quiero más información sobre ${title}`)}" target="_blank" rel="noopener noreferrer">
              ${WHATSAPP_SVG} <span>${t("moreInfo")}</span>
            </a>
            <button class="btn-explore" data-route-id="${r.id}">${t("explore")}</button>
          </div>
        </div>
      </div>
    `;
    listEl.appendChild(card);
  });

  listEl.querySelectorAll(".btn-explore").forEach((btn) => {
    btn.addEventListener("click", () => {
      const route = state.routes.find((r) => String(r.id) === btn.dataset.routeId);
      if (route) openRouteDetail(route);
    });
  });
}

function openRouteDetail(route) {
  state.activeRoute = route;
  state.activeStopIndex = 0;
  state.playedStops.clear();

  const detailView = document.getElementById("route-detail-view");
  const toursView = document.getElementById("tours-view");
  if (toursView) toursView.classList.add("hidden");
  if (detailView) detailView.classList.remove("hidden");

  renderStopsInDetail();
  loadStopAudio(0, false);
}

function renderStopsInDetail() {
  const container = document.getElementById("stops-container");
  if (!container || !state.activeRoute) return;
  const stops = state.activeRoute.stops || [];
  container.innerHTML = "";

  stops.forEach((s, idx) => {
    const name = state.lang === "en" ? (s.name_en || s.name_es) : (s.name_es || s.name_en);
    const desc = state.lang === "en" ? (s.desc_en || s.desc_es) : (s.desc_es || s.desc_en);
    const el = document.createElement("div");
    el.className = `stop-item ${idx === state.activeStopIndex ? "active" : ""}`;
    el.innerHTML = `
      <div>
        <strong>${idx + 1}. ${name}</strong>
        ${desc ? `<p>${desc}</p>` : ""}
      </div>
      <button class="btn-play-stop" data-idx="${idx}">▶</button>
    `;
    el.querySelector(".btn-play-stop").addEventListener("click", () => loadStopAudio(idx, true));
    container.appendChild(el);
  });
}

/* ---------- 2. Reproductor HTML5 real (reinicio a 0:00 al cambiar idioma) ---------- */
function getStopAudioSource(stop) {
  const es = stop.audio_es ? String(stop.audio_es).trim() : "";
  const en = stop.audio_en ? String(stop.audio_en).trim() : "";
  if (state.lang === "en") {
    if (en) return { src: en, notice: "" };
    if (es) return { src: es, notice: t("audioOnlyEs") };
    return { src: "", notice: t("noAudioStop") };
  } else {
    if (es) return { src: es, notice: "" };
    if (en) return { src: en, notice: t("audioOnlyEn") };
    return { src: "", notice: t("noAudioStop") };
  }
}

function loadStopAudio(index, autoPlay = false) {
  if (!state.activeRoute || !state.activeRoute.stops || !state.activeRoute.stops[index]) return;
  state.activeStopIndex = index;
  const stop = state.activeRoute.stops[index];
  const { src, notice } = getStopAudioSource(stop);

  const dockTitle = document.getElementById("dock-title");
  if (dockTitle) {
    dockTitle.textContent = state.lang === "en" ? (stop.name_en || stop.name_es) : (stop.name_es || stop.name_en);
  }
  const noticeEl = document.getElementById("dock-notice");
  if (noticeEl) noticeEl.textContent = notice;

  state.audio.pause();
  state.audio.currentTime = 0;

  if (!src) {
    state.audio.removeAttribute("src");
    state.isPlaying = false;
    updatePlayButton();
    renderStopsInDetail();
    return;
  }

  state.audio.src = src;
  state.audio.load();
  if (autoPlay) {
    state.audio.play().then(() => {
      state.isPlaying = true;
      state.playedStops.add(stop.id);
      updatePlayButton();
    }).catch((e) => console.warn("Reproducción bloqueada por navegador:", e));
  } else {
    state.isPlaying = false;
    updatePlayButton();
  }
  renderStopsInDetail();
}

function updatePlayButton() {
  const btn = document.getElementById("dock-play-btn");
  if (btn) btn.textContent = state.isPlaying ? "⏸" : "▶";
}

state.audio.addEventListener("timeupdate", () => {
  const prog = document.getElementById("dock-progress");
  const cur = document.getElementById("dock-current-time");
  const dur = document.getElementById("dock-duration");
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

/* ---------- 3. GPS en vivo (una parada a la vez) ---------- */
function startGpsTracking() {
  const statusEl = document.getElementById("gps-status");
  if (!("geolocation" in navigator)) {
    if (statusEl) statusEl.textContent = t("gpsDenied");
    return;
  }
  if (state.gpsWatchId !== null) return;

  state.gpsWatchId = navigator.geolocation.watchPosition(
    (pos) => {
      const { latitude, longitude, accuracy } = pos.coords;
      if (statusEl) statusEl.textContent = `${t("gpsActive")} ±${Math.round(accuracy)} m`;

      if (!state.activeRoute || !state.activeRoute.stops) return;
      if (state.isPlaying) return; // No interrumpe si ya está sonando otra parada

      const stops = state.activeRoute.stops;
      for (let i = 0; i < stops.length; i++) {
        const s = stops[i];
        if (state.playedStops.has(s.id)) continue;
        const radius = Number(s.radio_m || 25);
        const dist = distanceMeters(latitude, longitude, Number(s.lat), Number(s.lng));
        if (dist <= radius) {
          loadStopAudio(i, true);
          break;
        }
      }
    },
    () => {
      if (statusEl) statusEl.textContent = t("gpsDenied");
    },
    { enableHighAccuracy: true, maximumAge: 5000, timeout: 10000 }
  );
}

function stopGpsTracking() {
  if (state.gpsWatchId !== null) {
    navigator.geolocation.clearWatch(state.gpsWatchId);
    state.gpsWatchId = null;
  }
}

/* ---------- 4. Traducción y reinicio de audio al cambiar idioma ---------- */
function applyTranslations() {
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.dataset.i18n;
    if (I18N[state.lang][key]) el.textContent = t(key);
  });

  const waMenu = document.getElementById("menu-whatsapp-cta");
  if (waMenu) {
    waMenu.href = whatsappLink("Tengo un problema / Necesito ayuda");
    waMenu.innerHTML = `${WHATSAPP_SVG} <span>${t("menuContact")}</span>`;
  }

  renderRoutes();
  if (state.activeRoute) {
    const wasPlaying = state.isPlaying;
    loadStopAudio(state.activeStopIndex, wasPlaying);
  }
}

document.addEventListener("DOMContentLoaded", () => {
  applyTranslations();
  fetchRoutes();

  const langBtn = document.getElementById("lang-toggle");
  if (langBtn) {
    langBtn.addEventListener("click", () => {
      state.lang = state.lang === "es" ? "en" : "es";
      localStorage.setItem("hao_lang", state.lang);
      applyTranslations();
    });
  }

  const playBtn = document.getElementById("dock-play-btn");
  if (playBtn) {
    playBtn.addEventListener("click", () => {
      if (!state.audio.src) return;
      if (state.isPlaying) {
        state.audio.pause();
        state.isPlaying = false;
      } else {
        state.audio.play().then(() => { state.isPlaying = true; updatePlayButton(); });
      }
      updatePlayButton();
    });
  }

  const prog = document.getElementById("dock-progress");
  if (prog) {
    prog.addEventListener("input", () => {
      if (state.audio.duration) {
        state.audio.currentTime = (prog.value / 100) * state.audio.duration;
      }
    });
  }

  const gpsSwitch = document.getElementById("gps-toggle");
  if (gpsSwitch) {
    gpsSwitch.addEventListener("change", (e) => {
      if (e.target.checked) startGpsTracking();
      else stopGpsTracking();
    });
  }
});
