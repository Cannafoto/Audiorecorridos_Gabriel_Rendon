const I18N = {
  es: {
    headerSub: "Audioguías Culturales",
    adminBtn: "Admin",
    heroKicker: "EXPLORA A TU PROPIO RITMO",
    heroTitle: "Historias vivas en cada piedra, telar y mercado",
    heroDesc: "Activa el audio automático por GPS o descárgalo para escucharlo sin señal durante tu recorrido.",
    availableTours: "Recorridos Disponibles",
    backCatalog: "← Volver a recorridos",
    interactiveMap: "Mapa & Geovallas GPS",
    gpsStandby: "GPS en espera • Toca una parada o simula tu ubicación",
    autoPlayGps: "Auto-Audio GPS",
    simLabel: "Simulador de llegada GPS (Demo):",
    stopsHeading: "Paradas del Recorrido",
    unlockBtn: "Desbloquear Recorrido",
    unlockedStatus: "✓ Ruta desbloqueada",
    offlineBtn: "Descargar Modo Offline",
    offlineReady: "✓ Guardado para uso Offline",
    previewFree: "Muestra gratuita",
    listenStop: "Escuchar",
    lockedStop: "Bloqueado",
    durationLabel: "Duración",
    transportLabel: "Transporte",
    courtesyLabel: "Cortesías digitales",
    customLabel: "Personalización",
    unlockKicker: "ACCESO COMPLETO POR PERSONA",
    unlockDesc: "Desbloquea todas las audioguías, el mapa GPS automático, el podcast y el PDF histórico.",
    tabCode: "Tengo un código",
    tabPay: "Pagar en línea",
    enterCodeLabel: "Ingresa el código enviado por tu guía vía WhatsApp:",
    redeemBtn: "Activar",
    demoCodeHint: "Código de demostración: OAXACA2026",
    oneTimePay: "Pago único por persona:",
    mpSub: "Tarjetas, SPEI y efectivo",
    ppSub: "Pago internacional seguro",
    adminTitle: "Panel de Administrador",
    exitAdmin: "Salir del Panel",
    addRouteTitle: "+ Nueva Ruta Turística",
    saveRouteBtn: "Publicar Ruta en Catálogo",
    codesTitle: "Códigos de Desbloqueo (WhatsApp)",
    codesDesc: "Genera códigos únicos para enviar a turistas que reservaron directo con el guía.",
    genCodeBtn: "Generar Código",
    manageRoutesTitle: "Rutas Activas",
    footerRights: "Experiencia Cultural Interactiva",
    triggeredGps: "Disparo automático GPS",
    manualPlay: "Reproducción manual",
    invalidCode: "Código no válido. Intenta con OAXACA2026.",
    validCode: "¡Acceso concedido! Disfruta el recorrido."
  },
  en: {
    headerSub: "Cultural Audio Guides",
    adminBtn: "Admin",
    heroKicker: "EXPLORE AT YOUR OWN PACE",
    heroTitle: "Living stories in every stone, loom, and market",
    heroDesc: "Enable automatic GPS audio triggers or download the tour for offline listening along the route.",
    availableTours: "Available Tours",
    backCatalog: "← Back to tours",
    interactiveMap: "Interactive Map & GPS Geofences",
    gpsStandby: "GPS standby • Tap a stop or simulate your arrival",
    autoPlayGps: "Auto-Audio GPS",
    simLabel: "GPS Arrival Simulator (Demo):",
    stopsHeading: "Tour Stops",
    unlockBtn: "Unlock Full Tour",
    unlockedStatus: "✓ Tour unlocked",
    offlineBtn: "Download Offline Mode",
    offlineReady: "✓ Saved for Offline Use",
    previewFree: "Free preview",
    listenStop: "Listen",
    lockedStop: "Locked",
    durationLabel: "Duration",
    transportLabel: "Transportation",
    courtesyLabel: "Digital courtesies",
    customLabel: "Customization",
    unlockKicker: "FULL ACCESS PER PERSON",
    unlockDesc: "Unlock all audio stops, automatic GPS triggers, the tour podcast, and the historical PDF.",
    tabCode: "I have a code",
    tabPay: "Pay online",
    enterCodeLabel: "Enter the access code sent by your guide via WhatsApp:",
    redeemBtn: "Activate",
    demoCodeHint: "Demo access code: OAXACA2026",
    oneTimePay: "One-time payment per person:",
    mpSub: "Cards, bank transfer & cash",
    ppSub: "Secure international checkout",
    adminTitle: "Administrator Dashboard",
    exitAdmin: "Exit Dashboard",
    addRouteTitle: "+ Add New Tour Route",
    saveRouteBtn: "Publish Tour to Catalog",
    codesTitle: "Unlock Codes (WhatsApp)",
    codesDesc: "Generate single-use codes to share with travelers who booked directly with the guide.",
    genCodeBtn: "Generate Code",
    manageRoutesTitle: "Active Tours",
    footerRights: "Interactive Cultural Experience",
    triggeredGps: "GPS Geofence Trigger",
    manualPlay: "Manual playback",
    invalidCode: "Invalid code. Try OAXACA2026.",
    validCode: "Access granted! Enjoy your tour."
  }
};

const DEFAULT_ROUTES = [
  {
    id: "raices-zapotecas",
    title_es: "Raíces Zapotecas",
    title_en: "Zapotec Roots",
    subtitle_es: "Zapotecas del Valle de Tlacolula • Lambityeco - Tlacolula - Mitla - Teotitlán del Valle",
    subtitle_en: "Zapotecs of the Tlacolula Valley • Lambityeco - Tlacolula - Mitla - Teotitlán del Valle",
    desc_es: "Un recorrido por el corazón zapoteca de los Valles Centrales, donde la historia antigua, la fe popular y el arte vivo se encuentran en un mismo camino.",
    desc_en: "A journey through the Zapotec heartland of the Central Valleys, where ancient history, popular faith, and living art meet on a single path.",
    duration: "6 horas / 6 hours",
    price_mxn: 350,
    price_usd: 20,
    transport_es: "Incluye transporte privado desde y hacia tu hotel",
    transport_en: "Includes private transportation to and from your hotel",
    courtesy_es: "Guía interactiva de la ciudad, podcast del recorrido y PDF con mapas e imágenes del Oaxaca antiguo",
    courtesy_en: "Interactive city guide, tour podcast, and PDF with maps and images of ancient Oaxaca",
    custom_es: "Horarios, paradas y ritmo se adaptan a tus intereses",
    custom_en: "Schedules, stops, and pace adapt to your interests",
    stops: [
      {
        id: "stop-1",
        free: true,
        lat: 16.9686,
        lng: -96.4947,
        name_es: "Zona Arqueológica de Lambityeco y sus mascarones de estuco",
        name_en: "Lambityeco Archaeological Site & Stucco Masks",
        desc_es: "Antiguo centro productor de sal del periodo Clásico Tardío, célebre por los retratos en estuco de los gobernantes zapotecos y el friso de Cocijo.",
        desc_en: "Ancient salt-producing center from the Late Classic period, renowned for stucco portraits of Zapotec rulers and the frieze of Cocijo.",
        freq: 261.63
      },
      {
        id: "stop-2",
        free: false,
        lat: 16.9542,
        lng: -96.4764,
        name_es: "Desayuno tradicional en Tlacolula",
        name_en: "Traditional Breakfast in Tlacolula",
        desc_es: "Sabores ancestrales del Valle: chocolate de agua batido con molinillo, pan de yema, barbacoa de horno y tejate fresco.",
        desc_en: "Ancestral flavors of the valley: hand-frothed water chocolate, yolk bread, pit-roasted barbacoa, and fresh tejate.",
        freq: 293.66
      },
      {
        id: "stop-3",
        free: false,
        lat: 16.9551,
        lng: -96.4758,
        name_es: "Capilla de los Mártires, joya del barroco oaxaqueño",
        name_en: "Chapel of the Martyrs, Jewel of Oaxacan Baroque",
        desc_es: "Exuberante retablo dorado, yeserías policromadas y espejos que reflejan el sincretismo espiritual de los Valles Centrales.",
        desc_en: "Exuberant gilded altarpiece, polychrome plasterwork, and mirrors reflecting the spiritual syncretism of the Central Valleys.",
        freq: 329.63
      },
      {
        id: "stop-4",
        free: false,
        lat: 16.9261,
        lng: -96.3594,
        name_es: "Zona Arqueológica de Mitla y sus grecas de piedra",
        name_en: "Mitla Archaeological Site & Stone Fretwork",
        desc_es: "Lyobaa, el lugar de descanso. Sus muros ensamblados con miles de piedras talladas sin argamasa representan el cosmos zapoteco.",
        desc_en: "Lyobaa, the place of rest. Its walls assembled from thousands of carved stones without mortar depict the Zapotec cosmos.",
        freq: 392.00
      },
      {
        id: "stop-5",
        free: false,
        lat: 17.0281,
        lng: -96.5206,
        name_es: "Visita a talleres de textiles y arte contemporáneo zapoteca",
        name_en: "Zapotec Textile Workshops & Contemporary Art",
        desc_es: "Teotitlán del Valle: el proceso vivo de la lana cardada a mano, tintes naturales de grana cochinilla, añil y musgo de roca en telar de pedal.",
        desc_en: "Teotitlán del Valle: the living process of hand-carded wool, natural cochineal, indigo, and rock-moss dyes on pedal looms.",
        freq: 440.00
      }
    ]
  }
];

const state = {
  lang: localStorage.getItem("os_lang") || null,
  routes: JSON.parse(localStorage.getItem("os_routes")) || DEFAULT_ROUTES,
  unlocked: JSON.parse(localStorage.getItem("os_unlocked")) || [],
  offlineSaved: JSON.parse(localStorage.getItem("os_offline")) || [],
  codes: JSON.parse(localStorage.getItem("os_codes")) || [
    { code: "OAXACA2026", routeId: "raices-zapotecas", used: false },
    { code: "ZAPOTECA", routeId: "raices-zapotecas", used: false }
  ],
  activeRouteId: null,
  activeStopIndex: 0,
  isPlaying: false,
  progress: 0,
  progressTimer: null,
  audioCtx: null,
  oscillator: null,
  mapInstance: null,
  mapMarkers: []
};

function saveState() {
  localStorage.setItem("os_routes", JSON.stringify(state.routes));
  localStorage.setItem("os_unlocked", JSON.stringify(state.unlocked));
  localStorage.setItem("os_offline", JSON.stringify(state.offlineSaved));
  localStorage.setItem("os_codes", JSON.stringify(state.codes));
}

function t(key) {
  const dict = I18N[state.lang || "es"];
  return dict[key] || key;
}

function applyTranslations() {
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    el.textContent = t(key);
  });
  document.getElementById("toggle-lang-btn").textContent = state.lang === "es" ? "EN 🇺🇸" : "ES 🇲🇽";
}

function selectLanguage(lang) {
  state.lang = lang;
  localStorage.setItem("os_lang", lang);
  document.getElementById("language-gate").classList.add("hidden");
  document.getElementById("app-shell").classList.remove("hidden");
  applyTranslations();
  renderCatalog();
}

function renderCatalog() {
  const grid = document.getElementById("routes-grid");
  document.getElementById("routes-count").textContent = state.routes.length;
  grid.innerHTML = "";

  state.routes.forEach((route) => {
    const isUnlocked = state.unlocked.includes(route.id);
    const title = state.lang === "es" ? route.title_es : route.title_en;
    const sub = state.lang === "es" ? route.subtitle_es : route.subtitle_en;
    const desc = state.lang === "es" ? route.desc_es : route.desc_en;

    const card = document.createElement("article");
    card.className = "route-card";
    card.innerHTML = `
      <div class="route-cover">
        <div class="route-tags">
          <span class="pill">⏱ ${route.duration}</span>
          <span class="pill ${isUnlocked ? "unlocked" : ""}">
            ${isUnlocked ? t("unlockedStatus") : `${route.stops.length} paradas`}
          </span>
        </div>
        <div>
          <span class="hero-kicker">OAXACA • VALLES CENTRALES</span>
        </div>
      </div>
      <div class="route-body">
        <h3>${title}</h3>
        <div class="route-route-line">${sub}</div>
        <p>${desc}</p>
        <div class="route-footer">
          <span class="price-tag">$${route.price_mxn} MXN</span>
          <button class="btn-primary" data-open-route="${route.id}">
            ${isUnlocked ? "Abrir Ruta →" : "Explorar →"}
          </button>
        </div>
      </div>
    `;
    grid.appendChild(card);
  });

  grid.querySelectorAll("[data-open-route]").forEach((btn) => {
    btn.addEventListener("click", () => openTour(btn.getAttribute("data-open-route")));
  });
}

function openTour(routeId) {
  state.activeRouteId = routeId;
  const route = state.routes.find((r) => r.id === routeId);
  if (!route) return;

  document.getElementById("view-catalog").classList.add("hidden");
  document.getElementById("view-admin").classList.add("hidden");
  document.getElementById("view-tour").classList.remove("hidden");

  const title = state.lang === "es" ? route.title_es : route.title_en;
  const sub = state.lang === "es" ? route.subtitle_es : route.subtitle_en;
  const desc = state.lang === "es" ? route.desc_es : route.desc_en;
  const transport = state.lang === "es" ? route.transport_es : route.transport_en;
  const courtesy = state.lang === "es" ? route.courtesy_es : route.courtesy_en;
  const custom = state.lang === "es" ? route.custom_es : route.custom_en;

  document.getElementById("tour-header-card").innerHTML = `
    <span class="hero-kicker">${sub}</span>
    <h2>${title}</h2>
    <p style="margin-top:8px; color: var(--texto-muted);">${desc}</p>
    <div class="tour-meta-grid">
      <div class="meta-box"><strong>⏱ ${t("durationLabel")}</strong>${route.duration}</div>
      <div class="meta-box"><strong>🚐 ${t("transportLabel")}</strong>${transport || "Oaxaca Centro"}</div>
      <div class="meta-box"><strong>🎁 ${t("courtesyLabel")}</strong>${courtesy || "PDF + Mapa"}</div>
      <div class="meta-box"><strong>✨ ${t("customLabel")}</strong>${custom || "Flexible"}</div>
    </div>
  `;

  renderAccessPanel(route);
  renderStopsList(route);
  initTourMap(route);
}

function renderAccessPanel(route) {
  const isUnlocked = state.unlocked.includes(route.id);
  const isOffline = state.offlineSaved.includes(route.id);
  const panel = document.getElementById("access-panel");

  panel.innerHTML = `
    <div>
      <strong>${isUnlocked ? t("unlockedStatus") : `$${route.price_mxn} MXN / $${route.price_usd || 20} USD`}</strong>
      <p style="font-size:0.82rem; opacity:0.85;">
        ${isUnlocked ? "GPS + Audio + Descarga Offline disponibles" : t("unlockDesc")}
      </p>
    </div>
    <div style="display:flex; gap:8px; flex-wrap:wrap;">
      ${
        !isUnlocked
          ? `<button id="open-unlock-modal" class="btn-gold">${t("unlockBtn")}</button>`
          : ""
      }
      <button id="download-offline-btn" class="btn-secondary">
        ${isOffline ? t("offlineReady") : t("offlineBtn")}
      </button>
    </div>
  `;

  const unlockBtn = document.getElementById("open-unlock-modal");
  if (unlockBtn) {
    unlockBtn.addEventListener("click", () => {
      document.getElementById("modal-route-title").textContent =
        state.lang === "es" ? route.title_es : route.title_en;
      document.getElementById("modal-price-tag").textContent =
        `$${route.price_mxn} MXN / $${route.price_usd || 20} USD`;
      document.getElementById("unlock-modal").classList.remove("hidden");
    });
  }

  document.getElementById("download-offline-btn").addEventListener("click", () => {
    if (!state.offlineSaved.includes(route.id)) {
      state.offlineSaved.push(route.id);
      saveState();
      renderAccessPanel(route);
    }
  });
}

function renderStopsList(route) {
  const isUnlocked = state.unlocked.includes(route.id);
  const list = document.getElementById("stops-list");
  list.innerHTML = "";

  route.stops.forEach((stop, idx) => {
    const canPlay = isUnlocked || stop.free;
    const name = state.lang === "es" ? stop.name_es : stop.name_en;
    const desc = state.lang === "es" ? stop.desc_es : stop.desc_en;

    const item = document.createElement("div");
    item.className = `stop-item ${state.activeStopIndex === idx && state.isPlaying ? "active-stop" : ""}`;
    item.innerHTML = `
      <div class="stop-number">${idx + 1}</div>
      <div class="stop-main">
        <h4>${name} ${stop.free && !isUnlocked ? `<small style="color:var(--maguey)">(${t("previewFree")})</small>` : ""}</h4>
        <p>${desc}</p>
      </div>
      <button class="stop-play-btn ${canPlay ? "" : "locked"}" data-play-stop="${idx}">
        ${canPlay ? `▶ ${t("listenStop")}` : `🔒 ${t("lockedStop")}`}
      </button>
    `;
    list.appendChild(item);
  });

  list.querySelectorAll("[data-play-stop]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const idx = Number(btn.getAttribute("data-play-stop"));
      triggerStopAudio(idx, false);
    });
  });
}

function initTourMap(route) {
  const simBar = document.getElementById("sim-buttons");
  simBar.innerHTML = "";

  route.stops.forEach((stop, idx) => {
    const b = document.createElement("button");
    b.className = "sim-btn";
    b.textContent = `📍 ${idx + 1}. ${(state.lang === "es" ? stop.name_es : stop.name_en).slice(0, 22)}...`;
    b.addEventListener("click", () => simulateGpsArrival(idx));
    simBar.appendChild(b);
  });

  if (state.mapInstance) {
    state.mapInstance.remove();
  }

  const first = route.stops[0] || { lat: 16.95, lng: -96.47 };
  state.mapInstance = L.map("tour-map").setView([first.lat, first.lng], 11);

  L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
    attribution: "&copy; OpenStreetMap"
  }).addTo(state.mapInstance);

  const coords = [];
  route.stops.forEach((stop, idx) => {
    coords.push([stop.lat, stop.lng]);
    L.circle([stop.lat, stop.lng], {
      color: "#C81D4E",
      fillColor: "#F4A216",
      fillOpacity: 0.25,
      radius: 450
    }).addTo(state.mapInstance);

    L.marker([stop.lat, stop.lng])
      .addTo(state.mapInstance)
      .bindPopup(`<strong>${idx + 1}. ${state.lang === "es" ? stop.name_es : stop.name_en}</strong>`);
  });

  if (coords.length > 1) {
    L.polyline(coords, { color: "#192A6B", weight: 4, dashArray: "6, 8" }).addTo(state.mapInstance);
    state.mapInstance.fitBounds(coords, { padding: [25, 25] });
  }
}

function simulateGpsArrival(stopIdx) {
  const route = state.routes.find((r) => r.id === state.activeRouteId);
  if (!route || !route.stops[stopIdx]) return;

  const stop = route.stops[stopIdx];
  if (state.mapInstance) {
    state.mapInstance.setView([stop.lat, stop.lng], 15);
  }

  const autoEnabled = document.getElementById("auto-gps-toggle").checked;
  document.getElementById("gps-status-text").textContent =
    `📍 Geovalla activada: ${state.lang === "es" ? stop.name_es : stop.name_en}`;

  if (autoEnabled) {
    triggerStopAudio(stopIdx, true);
  }
}

function triggerStopAudio(stopIdx, fromGps) {
  const route = state.routes.find((r) => r.id === state.activeRouteId);
  if (!route) return;
  const stop = route.stops[stopIdx];
  const isUnlocked = state.unlocked.includes(route.id);

  if (!isUnlocked && !stop.free) {
    document.getElementById("modal-route-title").textContent =
      state.lang === "es" ? route.title_es : route.title_en;
    document.getElementById("unlock-modal").classList.remove("hidden");
    return;
  }

  state.activeStopIndex = stopIdx;
  state.isPlaying = true;
  state.progress = 0;

  document.getElementById("audio-dock").classList.remove("hidden");
  document.getElementById("dock-stop-title").textContent =
    `${stopIdx + 1}. ${state.lang === "es" ? stop.name_es : stop.name_en}`;
  document.getElementById("dock-stop-sub").textContent =
    state.lang === "es" ? route.title_es : route.title_en;
  document.getElementById("dock-trigger-badge").textContent =
    fromGps ? t("triggeredGps") : t("manualPlay");
  document.getElementById("dock-play-pause").textContent = "⏸";

  playAmbientTone(stop.freq || 320);
  renderStopsList(route);

  clearInterval(state.progressTimer);
  state.progressTimer = setInterval(() => {
    if (!state.isPlaying) return;
    state.progress += 1;
    document.getElementById("dock-progress").value = state.progress;
    const secs = Math.floor((state.progress / 100) * 90);
    const mm = String(Math.floor(secs / 60)).padStart(2, "0");
    const ss = String(secs % 60).padStart(2, "0");
    document.getElementById("dock-current-time").textContent = `${mm}:${ss}`;

    if (state.progress >= 100) {
      stopAudio();
    }
  }, 450);
}

function playAmbientTone(freq) {
  stopOscillator();
  try {
    const AudioContext = window.AudioContext || window.webkitAudioContext;
    if (!state.audioCtx) state.audioCtx = new AudioContext();
    const osc = state.audioCtx.createOscillator();
    const gain = state.audioCtx.createGain();
    osc.type = "sine";
    osc.frequency.setValueAtTime(freq, state.audioCtx.currentTime);
    gain.gain.setValueAtTime(0.03, state.audioCtx.currentTime);
    osc.connect(gain);
    gain.connect(state.audioCtx.destination);
    osc.start();
    state.oscillator = osc;
  } catch (e) {
    // Silencio seguro si el navegador bloquea Web Audio
  }
}

function stopOscillator() {
  if (state.oscillator) {
    try {
      state.oscillator.stop();
      state.oscillator.disconnect();
    } catch (e) {}
    state.oscillator = null;
  }
}

function stopAudio() {
  state.isPlaying = false;
  stopOscillator();
  clearInterval(state.progressTimer);
  document.getElementById("dock-play-pause").textContent = "▶";
}

function unlockCurrentRoute() {
  if (!state.activeRouteId) return;
  if (!state.unlocked.includes(state.activeRouteId)) {
    state.unlocked.push(state.activeRouteId);
    saveState();
  }
  const route = state.routes.find((r) => r.id === state.activeRouteId);
  document.getElementById("unlock-modal").classList.add("hidden");
  renderAccessPanel(route);
  renderStopsList(route);
  renderCatalog();
}

/* PANEL ADMINISTRADOR */
function openAdminPanel() {
  document.getElementById("view-catalog").classList.add("hidden");
  document.getElementById("view-tour").classList.add("hidden");
  document.getElementById("view-admin").classList.remove("hidden");
  renderAdminData();
}

function renderAdminData() {
  const select = document.getElementById("admin-code-route");
  select.innerHTML = state.routes
    .map((r) => `<option value="${r.id}">${r.title_es}</option>`)
    .join("");

  const codesList = document.getElementById("generated-codes-list");
  codesList.innerHTML = state.codes
    .map(
      (c) => `
      <div class="code-pill-item">
        <span>🔑 ${c.code}</span>
        <span>${c.routeId}</span>
      </div>`
    )
    .join("");

  const routesTable = document.getElementById("admin-routes-table");
  routesTable.innerHTML = state.routes
    .map(
      (r) => `
      <div class="admin-route-row">
        <div>
          <strong>${r.title_es} / ${r.title_en}</strong>
          <div style="font-size:0.8rem; color:var(--texto-muted);">${r.stops.length} paradas • $${r.price_mxn} MXN</div>
        </div>
        <button class="btn-secondary" data-delete-route="${r.id}">Eliminar</button>
      </div>`
    )
    .join("");

  routesTable.querySelectorAll("[data-delete-route]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const id = btn.getAttribute("data-delete-route");
      if (state.routes.length <= 1) return;
      state.routes = state.routes.filter((r) => r.id !== id);
      saveState();
      renderAdminData();
      renderCatalog();
    });
  });
}

/* INICIALIZACIÓN DE EVENTOS */
document.addEventListener("DOMContentLoaded", () => {
  document.querySelectorAll("[data-select-lang]").forEach((btn) => {
    btn.addEventListener("click", () => selectLanguage(btn.getAttribute("data-select-lang")));
  });

  if (state.lang) {
    selectLanguage(state.lang);
  }

  document.getElementById("toggle-lang-btn").addEventListener("click", () => {
    selectLanguage(state.lang === "es" ? "en" : "es");
    if (state.activeRouteId && !document.getElementById("view-tour").classList.contains("hidden")) {
      openTour(state.activeRouteId);
    }
  });

  document.getElementById("nav-home").addEventListener("click", () => {
    document.getElementById("view-tour").classList.add("hidden");
    document.getElementById("view-admin").classList.add("hidden");
    document.getElementById("view-catalog").classList.remove("hidden");
    renderCatalog();
  });

  document.getElementById("back-to-catalog").addEventListener("click", () => {
    document.getElementById("view-tour").classList.add("hidden");
    document.getElementById("view-catalog").classList.remove("hidden");
    renderCatalog();
  });

  document.getElementById("dock-play-pause").addEventListener("click", () => {
    if (state.isPlaying) {
      stopAudio();
    } else {
      triggerStopAudio(state.activeStopIndex, false);
    }
  });

  document.getElementById("dock-prev").addEventListener("click", () => {
    if (state.activeStopIndex > 0) triggerStopAudio(state.activeStopIndex - 1, false);
  });

  document.getElementById("dock-next").addEventListener("click", () => {
    const route = state.routes.find((r) => r.id === state.activeRouteId);
    if (route && state.activeStopIndex < route.stops.length - 1) {
      triggerStopAudio(state.activeStopIndex + 1, false);
    }
  });

  document.getElementById("close-modal-btn").addEventListener("click", () => {
    document.getElementById("unlock-modal").classList.add("hidden");
  });

  document.querySelectorAll(".tab-btn").forEach((tab) => {
    tab.addEventListener("click", () => {
      document.querySelectorAll(".tab-btn").forEach((tBtn) => tBtn.classList.remove("active"));
      tab.classList.add("active");
      const target = tab.getAttribute("data-tab");
      document.getElementById("tab-code").classList.toggle("hidden", target !== "code");
      document.getElementById("tab-pay").classList.toggle("hidden", target !== "pay");
    });
  });

  document.getElementById("redeem-code-btn").addEventListener("click", () => {
    const val = document.getElementById("access-code-input").value.trim().toUpperCase();
    const feedback = document.getElementById("code-feedback");
    const match = state.codes.find((c) => c.code === val);

    if (match) {
      feedback.style.color = "var(--maguey)";
      feedback.textContent = t("validCode");
      setTimeout(unlockCurrentRoute, 650);
    } else {
      feedback.style.color = "var(--cochinilla)";
      feedback.textContent = t("invalidCode");
    }
  });

  document.querySelectorAll("[data-sim-pay]").forEach((payBtn) => {
    payBtn.addEventListener("click", () => {
      unlockCurrentRoute();
    });
  });

  document.getElementById("open-admin-btn").addEventListener("click", openAdminPanel);
  document.getElementById("close-admin-btn").addEventListener("click", () => {
    document.getElementById("view-admin").classList.add("hidden");
    document.getElementById("view-catalog").classList.remove("hidden");
  });

  document.getElementById("admin-route-form").addEventListener("submit", (e) => {
    e.preventDefault();
    const fd = new FormData(e.target);
    const newRoute = {
      id: "ruta-" + Date.now(),
      title_es: fd.get("title_es"),
      title_en: fd.get("title_en"),
      subtitle_es: fd.get("subtitle_es"),
      subtitle_en: fd.get("subtitle_en"),
      desc_es: fd.get("desc_es"),
      desc_en: fd.get("desc_en"),
      duration: fd.get("duration"),
      price_mxn: Number(fd.get("price_mxn")),
      price_usd: Math.round(Number(fd.get("price_mxn")) / 17),
      stops: [
        {
          id: "s-1",
          free: true,
          lat: 17.0654,
          lng: -96.7236,
          name_es: "Punto de encuentro inicial",
          name_en: "Initial meeting point",
          desc_es: "Introducción histórica del recorrido.",
          desc_en: "Historical introduction to the tour.",
          freq: 330
        }
      ]
    };
    state.routes.push(newRoute);
    saveState();
    e.target.reset();
    renderAdminData();
    renderCatalog();
  });

  document.getElementById("generate-code-btn").addEventListener("click", () => {
    const routeId = document.getElementById("admin-code-route").value;
    const randomCode = "OAX-" + Math.random().toString(36).substring(2, 6).toUpperCase();
    state.codes.unshift({ code: randomCode, routeId, used: false });
    saveState();
    renderAdminData();
  });
});
