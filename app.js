const APP_CONFIG = {
  brandName: "Hosts around Oaxaca",
  ownerName: "Gabo Rendón",
  ownerEmail: "hosts.around.oaxaca@gmail.com",
  whatsappNumber: "529511277155",
  spotifyPodcastUrl: "https://open.spotify.com/show/7BpJ1itoPi8gdVQYtOlhi8?si=44dc611022aa4981",
  spotifyPlaylistUrl: "https://open.spotify.com/playlist/6b6Wprdm0Jtfig7j030E6X?si=de15e65f600f4e2a"
};

const WHATSAPP_SVG = `<svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor" aria-hidden="true"><path d="M20.52 3.48A11.86 11.86 0 0 0 12.06 0C5.49 0 .14 5.35.14 11.92c0 2.1.55 4.15 1.6 5.96L0 24l6.3-1.65a11.88 11.88 0 0 0 5.76 1.47h.01c6.57 0 11.92-5.35 11.92-11.92 0-3.18-1.24-6.17-3.47-8.42zM12.07 21.8h-.01a9.87 9.87 0 0 1-5.03-1.38l-.36-.21-3.74.98 1-3.65-.24-.37a9.86 9.86 0 0 1-1.51-5.25c0-5.45 4.44-9.89 9.9-9.89 2.64 0 5.13 1.03 6.99 2.9a9.82 9.82 0 0 1 2.9 7c0 5.45-4.44 9.87-9.9 9.87zm5.43-7.41c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.61-.92-2.2-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.8.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.22 3.08c.15.2 2.1 3.2 5.08 4.49.71.31 1.26.49 1.69.63.71.22 1.36.19 1.87.12.57-.08 1.76-.72 2.01-1.41.25-.7.25-1.29.17-1.41-.07-.12-.27-.2-.57-.35z"/></svg>`;

const TONAL_SIGNS = [
  { slug: "cipactli", nahuatl: "Cipactli", es: "Lagarto", en: "Crocodile", desc_es: "Inicio, fuerza primordial y fertilidad. Es un día propicio para comenzar proyectos y sembrar intenciones duraderas.", desc_en: "Beginning, primordial force, and fertility. A favorable day to start new projects and plant lasting intentions." },
  { slug: "ehecatl", nahuatl: "Ehecatl", es: "Viento", en: "Wind", desc_es: "Aliento vital, cambio y sabiduría. Representa el movimiento que despeja lo antiguo y abre espacio a nuevas ideas.", desc_en: "Vital breath, change, and wisdom. It represents the movement that clears the old and makes room for new ideas." },
  { slug: "calli", nahuatl: "Calli", es: "Casa", en: "House", desc_es: "Refugio, descanso y memoria ancestral. Invita a fortalecer los lazos con la familia, el hogar y la comunidad.", desc_en: "Shelter, rest, and ancestral memory. It invites you to strengthen bonds with family, home, and community." },
  { slug: "cuetzpalin", nahuatl: "Cuetzpalin", es: "Lagartija", en: "Lizard", desc_es: "Vitalidad, agilidad y abundancia. Es un signo de energía despierta, rapidez de mente y buena fortuna en el trabajo.", desc_en: "Vitality, agility, and abundance. A sign of awake energy, quick thinking, and good fortune in one's craft." },
  { slug: "coatl", nahuatl: "Coatl", es: "Serpiente", en: "Serpent", desc_es: "Energía terrestre, movimiento y renovación. Símbolo de fuerza constante, cambio de piel y sabiduría práctica.", desc_en: "Earthly energy, movement, and renewal. A symbol of steady strength, shedding the old, and practical wisdom." },
  { slug: "miquiztli", nahuatl: "Miquiztli", es: "Muerte", en: "Death", desc_es: "Transformación profunda y guía espiritual. No simboliza el final, sino el cierre necesario de ciclos para renacer.", desc_en: "Deep transformation and spiritual guidance. It does not symbolize the end, but the necessary closing of cycles to be reborn." },
  { slug: "mazatl", nahuatl: "Mazatl", es: "Venado", en: "Deer", desc_es: "Sensibilidad, intuición y camino libre. Favorece los viajes, la contemplación y la conexión con la naturaleza.", desc_en: "Sensitivity, intuition, and open path. It favors travel, contemplation, and connection with nature." },
  { slug: "tochtli", nahuatl: "Tochtli", es: "Conejo", en: "Rabbit", desc_es: "Cosecha, alegría y fertilidad lunar. Asociado con la abundancia de la tierra y la celebración compartida.", desc_en: "Harvest, joy, and lunar fertility. Associated with the earth's abundance and shared celebration." },
  { slug: "atl", nahuatl: "Atl", es: "Agua", en: "Water", desc_es: "Emoción, purificación y fluidez. Enseña a adaptarse con serenidad y a limpiar lo que pesa en el espíritu.", desc_en: "Emotion, purification, and fluidity. It teaches serene adaptability and cleansing what weighs on the spirit." },
  { slug: "itzcuintli", nahuatl: "Itzcuintli", es: "Perro", en: "Dog", desc_es: "Lealtad, protección y compañía. Es el guía fiel que acompaña el camino y resguarda los vínculos sinceros.", desc_en: "Loyalty, protection, and companionship. The faithful guide that walks the path and protects sincere bonds." },
  { slug: "ozomatli", nahuatl: "Ozomatli", es: "Mono", en: "Monkey", desc_es: "Arte, música, juego y creatividad. Un día regido por la expresión libre, el ingenio y la alegría del oficio.", desc_en: "Art, music, play, and creativity. A day ruled by free expression, wit, and the joy of creation." },
  { slug: "malinalli", nahuatl: "Malinalli", es: "Hierba", en: "Grass", desc_es: "Resiliencia, sanación y persistencia. Como la hierba que vuelve a brotar, habla de la fuerza para recuperarse.", desc_en: "Resilience, healing, and persistence. Like grass that grows back, it speaks of the strength to recover." },
  { slug: "acatl", nahuatl: "Acatl", es: "Caña", en: "Reed", desc_es: "Rectitud, justicia y crecimiento firme. Representa la verdad que guía el camino y la claridad de propósito.", desc_en: "Integrity, justice, and steady growth. It represents the truth that guides the path and clarity of purpose." },
  { slug: "ocelotl", nahuatl: "Ocelotl", es: "Jaguar", en: "Jaguar", desc_es: "Valentía, noche sagrada y poder interior. Evoca la fuerza silenciosa, el coraje y la observación aguda.", desc_en: "Courage, sacred night, and inner power. It evokes quiet strength, bravery, and sharp observation." },
  { slug: "cuauhtli", nahuatl: "Cuauhtli", es: "Águila", en: "Eagle", desc_es: "Visión elevada, sol y libertad. Impulsa a mirar más allá de lo inmediato y actuar con determinación.", desc_en: "High vision, sun, and freedom. It encourages looking beyond the immediate and acting with determination." },
  { slug: "cozcacuauhtli", nahuatl: "Cozcacuauhtli", es: "Zopilote", en: "Vulture", desc_es: "Experiencia, purificación y longevidad. Simboliza la sabiduría de los años y la capacidad de renovar el entorno.", desc_en: "Experience, purification, and longevity. It symbolizes the wisdom of years and the ability to renew one's surroundings." },
  { slug: "ollin", nahuatl: "Ollin", es: "Movimiento", en: "Movement", desc_es: "Pulso vital, transformación y equilibrio. Es la fuerza dinámica que mantiene en armonía el universo.", desc_en: "Vital pulse, transformation, and balance. The dynamic force that keeps the universe in harmony." },
  { slug: "tecpatl", nahuatl: "Tecpatl", es: "Pedernal", en: "Flint", desc_es: "Verdad, claridad y corte decisivo. Un día para discernir con honestidad y tomar decisiones firmes.", desc_en: "Truth, clarity, and decisive vision. A day to discern honestly and make firm decisions." },
  { slug: "quiahuitl", nahuatl: "Quiahuitl", es: "Lluvia", en: "Rain", desc_es: "Sustento, siembra y regeneración. Anuncia alivio después de la espera y fertilidad para lo que está por nacer.", desc_en: "Sustenance, planting, and regeneration. It announces relief after waiting and fertility for what is about to be born." },
  { slug: "xochitl", nahuatl: "Xochitl", es: "Flor", en: "Flower", desc_es: "Belleza, expresión artística y plenitud. Celebra el florecimiento del espíritu y el valor de lo efímero.", desc_en: "Beauty, artistic expression, and fullness. It celebrates the flowering of the spirit and the value of the ephemeral." }
];

const YOALTECUHTLI_LORDS = [
  { name: "Xiuhtecuhtli", desc_es: "Señor del fuego y del tiempo; aporta claridad y calor al hogar.", desc_en: "Lord of fire and time; brings clarity and warmth to the hearth." },
  { name: "Itztli", desc_es: "Señor del pedernal; simboliza la firmeza y el discernimiento.", desc_en: "Lord of obsidian; symbolizes firmness and discernment." },
  { name: "Piltzintecuhtli", desc_es: "Señor joven del sol; favorece el inicio y la energía vital.", desc_en: "Young solar lord; favors new beginnings and vital energy." },
  { name: "Centeotl", desc_es: "Deidad del maíz; representa sustento, paciencia y abundancia.", desc_en: "Maize deity; represents sustenance, patience, and abundance." },
  { name: "Mictlantecuhtli", desc_es: "Señor del descanso; invita a soltar cargas y honrar a los ancestros.", desc_en: "Lord of rest; invites letting go of burdens and honoring ancestors." },
  { name: "Chalchiuhtlicue", desc_es: "Diosa del agua viva; trae fluidez, calma y renovación.", desc_en: "Goddess of living water; brings fluidity, calm, and renewal." },
  { name: "Tlazolteotl", desc_es: "Purificadora del espíritu; ayuda a transformar errores en aprendizaje.", desc_en: "Purifier of the spirit; helps transform mistakes into wisdom." },
  { name: "Tepeyollotl", desc_es: "Corazón del monte; otorga resguardo, intuición y firmeza interior.", desc_en: "Heart of the mountain; grants shelter, intuition, and inner steadiness." },
  { name: "Tlaloc", desc_es: "Señor de la lluvia; promueve la fertilidad, el cuidado y la regeneración.", desc_en: "Lord of rain; promotes fertility, care, and regeneration." }
];

const XIHUITL_VEINTENAS = [
  "Atlcahualo", "Tlacaxipehualiztli", "Tozoztontli", "Huey Tozoztli",
  "Toxcatl", "Etzalcualiztli", "Tecuilhuitontli", "Huey Tecuilhuitl",
  "Tlaxochimaco", "Xocotlhuetzi", "Ochpaniztli", "Teotleco",
  "Tepeilhuitl", "Quecholli", "Panquetzaliztli", "Atemoztli",
  "Tititl", "Izcalli", "Nemontemi"
];

const CORRELATIONS = {
  caso: { label: "Alfonso Caso", offset: 0 },
  nicholson: { label: "Alfonso Caso / Nicholson (Veintena)", offset: 0 },
  rodriguez: { label: "Francisco Rodríguez Cortés", offset: 1 }
};

function toJulianDay(year, monthIndex, day) {
  const m = monthIndex + 1;
  const a = Math.floor((14 - m) / 12);
  const y = year + 4800 - a;
  const mo = m + 12 * a - 3;

  const isGregorian =
    year > 1582 ||
    (year === 1582 && (m > 10 || (m === 10 && day >= 15)));

  if (isGregorian) {
    return (
      day +
      Math.floor((153 * mo + 2) / 5) +
      365 * y +
      Math.floor(y / 4) -
      Math.floor(y / 100) +
      Math.floor(y / 400) -
      32045
    );
  }

  return (
    day +
    Math.floor((153 * mo + 2) / 5) +
    365 * y +
    Math.floor(y / 4) -
    32083
  );
}

function calculateTonalName(day, monthIndex, year, corrKey) {
  const jdn = toJulianDay(year, monthIndex, day);

  // Calibración: 13 de agosto de 1521 (juliano) = 13 Cuetzpalin según la referencia solicitada
  const baseJdn = 2276830;
  const offset = (CORRELATIONS[corrKey] || CORRELATIONS.caso).offset;
  const diff = (jdn - baseJdn) + offset;

  const numeral = (((diff % 13) + 13) % 13) + 1;
  const signIdx = (((4 + diff) % 20) + 20) % 20;
  const sign = TONAL_SIGNS[signIdx];
  const trecenaSignIdx = (((signIdx - (numeral - 1)) % 20) + 20) % 20;

  // Yoaltecuhtli (Señor de la noche, ciclo de 9)
  const nightIdx = (((diff % 9) + 9) % 9);
  const nightLord = YOALTECUHTLI_LORDS[nightIdx];

  // Xihuitl (Día solar aproximado en ciclo de 365 días)
  const xihuitlDay = (((jdn - 2276830 + 180) % 365) + 365) % 365;
  const veintenaIdx = Math.min(Math.floor(xihuitlDay / 20), 18);
  const dayInVeintena = (xihuitlDay % 20) + 1;
  const xihuitlLabel = `${dayInVeintena} ${XIHUITL_VEINTENAS[veintenaIdx]}`;

  return {
    numeral,
    sign,
    trecenaSign: TONAL_SIGNS[trecenaSignIdx],
    nightLord,
    xihuitlLabel,
    corrLabel: (CORRELATIONS[corrKey] || CORRELATIONS.caso).label
  };
}

const I18N = {
  es: {
    headerSub: "by Gabo Rendón",
    menuTours: "Recorridos",
    menuCalendar: "Nombre Calendárico",
    menuPodcast: "Podcast en Spotify",
    menuPlaylist: "Playlist",
    menuContact: "Contáctanos",
    moreInfoBtn: "Más información",
    addAppleCal: "Añadir a Apple Calendar (.ics)",
    viewToursCta: "Ver recorridos",
    calKicker: "COSMOVISIÓN MESOAMERICANA",
    calTitle: "Tu Nombre Calendárico",
    calDesc: "Descubre el numeral y el signo del día que te corresponden según la cuenta sagrada (Tonalpohualli) de 260 días.",
    calDayLabel: "Día",
    calMonthLabel: "Mes",
    calYearLabel: "Año",
    calCorrLabel: "Correlación calendárica",
    calSubmitBtn: "Calcular Nombre Calendárico",
    calExplainHeading: "Significado de este día",
    heroKicker: "EXPLORA CON OJOS NUEVOS",
    heroTitle: "Experience the city like never before",
    heroDesc: "Recorridos culturales guiados por audio con GPS automático y descarga para escuchar sin conexión en Oaxaca.",
    availableTours: "Recorridos Disponibles",
    backFloating: "Recorridos",
    exploreBtn: "Explorar →",
    openRouteBtn: "Abrir Ruta →",
    stopsCountLabel: "paradas",
    interactiveMap: "Mapa & Geovallas GPS",
    gpsStandby: "GPS en espera • Toca una parada o simula tu ubicación",
    autoPlayGps: "Auto-Audio GPS",
    simLabel: "Simulador de llegada GPS (Demo):",
    stopsHeading: "Paradas del Recorrido",
    unlockBtn: "Desbloquear Recorrido",
    unlockedStatus: "✓ Ruta desbloqueada",
    offlineBtn: "Descargar Modo Offline",
    offlineReady: "✓ Guardado para uso Offline",
    listenStop: "Escuchar",
    unlockCtaStop: "Desbloquear",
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
    triggeredGps: "Disparo automático GPS",
    manualPlay: "Reproducción manual",
    invalidCode: "Código no válido. Intenta con OAXACA2026.",
    validCode: "¡Acceso concedido! Disfruta el recorrido."
  },
  en: {
    headerSub: "by Gabo Rendón",
    menuTours: "Tours",
    menuCalendar: "Calendar Name",
    menuPodcast: "Podcast on Spotify",
    menuPlaylist: "Playlist",
    menuContact: "Contact us",
    moreInfoBtn: "More info",
    addAppleCal: "Add to Apple Calendar (.ics)",
    viewToursCta: "View tours",
    calKicker: "MESOAMERICAN COSMOVISION",
    calTitle: "Your Calendar Name",
    calDesc: "Discover your day number and sign according to the sacred (Tonalpohualli) 260-day count.",
    calDayLabel: "Day",
    calMonthLabel: "Month",
    calYearLabel: "Year",
    calCorrLabel: "Calendar correlation",
    calSubmitBtn: "Calculate Calendar Name",
    calExplainHeading: "Meaning of this day",
    heroKicker: "DISCOVER WITH FRESH EYES",
    heroTitle: "Experience the city like never before",
    heroDesc: "Audio-guided cultural tours with automatic GPS triggers and offline downloads in Oaxaca.",
    availableTours: "Available Tours",
    backFloating: "Tours",
    exploreBtn: "Explore →",
    openRouteBtn: "Open Tour →",
    stopsCountLabel: "stops",
    interactiveMap: "Interactive Map & GPS Geofences",
    gpsStandby: "GPS standby • Tap a stop or simulate your arrival",
    autoPlayGps: "Auto-Audio GPS",
    simLabel: "GPS Arrival Simulator (Demo):",
    stopsHeading: "Tour Stops",
    unlockBtn: "Unlock Full Tour",
    unlockedStatus: "✓ Tour unlocked",
    offlineBtn: "Download Offline Mode",
    offlineReady: "✓ Saved for Offline Use",
    listenStop: "Listen",
    unlockCtaStop: "Unlock",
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
    triggeredGps: "GPS Geofence Trigger",
    manualPlay: "Manual playback",
    invalidCode: "Invalid code. Try OAXACA2026.",
    validCode: "Access granted! Enjoy your tour."
  }
};

const ROUTES = [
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
      { id: "stop-1", lat: 16.9686, lng: -96.4947, name_es: "Zona Arqueológica de Lambityeco y sus mascarones de estuco", name_en: "Lambityeco Archaeological Site & Stucco Masks", desc_es: "Antiguo centro productor de sal del periodo Clásico Tardío, célebre por los retratos en estuco de los gobernantes zapotecos y el friso de Cocijo.", desc_en: "Ancient salt-producing center from the Late Classic period, renowned for stucco portraits of Zapotec rulers and the frieze of Cocijo.", freq: 261.63 },
      { id: "stop-2", lat: 16.9542, lng: -96.4764, name_es: "Desayuno tradicional en Tlacolula", name_en: "Traditional Breakfast in Tlacolula", desc_es: "Sabores ancestrales del Valle: chocolate de agua batido con molinillo, pan de yema, barbacoa de horno y tejate fresco.", desc_en: "Ancestral flavors of the valley: hand-frothed water chocolate, yolk bread, pit-roasted barbacoa, and fresh tejate.", freq: 293.66 },
      { id: "stop-3", lat: 16.9551, lng: -96.4758, name_es: "Capilla de los Mártires, joya del barroco oaxaqueño", name_en: "Chapel of the Martyrs, Jewel of Oaxacan Baroque", desc_es: "Exuberante retablo dorado, yeserías policromadas y espejos que reflejan el sincretismo espiritual de los Valles Centrales.", desc_en: "Exuberant gilded altarpiece, polychrome plasterwork, and mirrors reflecting the spiritual syncretism of the Central Valleys.", freq: 329.63 },
      { id: "stop-4", lat: 16.9261, lng: -96.3594, name_es: "Zona Arqueológica de Mitla y sus grecas de piedra", name_en: "Mitla Archaeological Site & Stone Fretwork", desc_es: "Lyobaa, el lugar de descanso. Sus muros ensamblados con miles de piedras talladas sin argamasa representan el cosmos zapoteco.", desc_en: "Lyobaa, the place of rest. Its walls assembled from thousands of carved stones without mortar depict the Zapotec cosmos.", freq: 392.00 },
      { id: "stop-5", lat: 17.0281, lng: -96.5206, name_es: "Visita a talleres de textiles y arte contemporáneo zapoteca", name_en: "Zapotec Textile Workshops & Contemporary Art", desc_es: "Teotitlán del Valle: el proceso vivo de la lana cardada a mano, tintes naturales de grana cochinilla, añil y musgo de roca en telar de pedal.", desc_en: "Teotitlán del Valle: the living process of hand-carded wool, natural cochineal, indigo, and rock-moss dyes on pedal looms.", freq: 440.00 }
    ]
  }
];

const state = {
  lang: localStorage.getItem("os_lang") || null,
  unlocked: JSON.parse(localStorage.getItem("os_unlocked")) || [],
  offlineSaved: JSON.parse(localStorage.getItem("os_offline")) || [],
  codes: ["OAXACA2026", "ZAPOTECA"],
  activeRouteId: null,
  activeStopIndex: 0,
  isPlaying: false,
  progress: 0,
  progressTimer: null,
  audioCtx: null,
  oscillator: null,
  mapInstance: null
};

function saveState() {
  localStorage.setItem("os_unlocked", JSON.stringify(state.unlocked));
  localStorage.setItem("os_offline", JSON.stringify(state.offlineSaved));
}

function t(key) {
  return (I18N[state.lang || "es"] || {})[key] || key;
}

function whatsappLink(message) {
  const isAndroid = /Android/i.test(navigator.userAgent);
  const encoded = encodeURIComponent(message);
  if (isAndroid) {
    return `whatsapp://send?phone=${APP_CONFIG.whatsappNumber}&text=${encoded}`;
  }
  return `https://wa.me/${APP_CONFIG.whatsappNumber}?text=${encoded}`;
}

function downloadIcsEvent(title, description, dateObj) {
  const pad = (n) => String(n).padStart(2, "0");
  const y = dateObj.getFullYear();
  const m = pad(dateObj.getMonth() + 1);
  const d = pad(dateObj.getDate());
  const startStr = `${y}${m}${d}T100000`;
  const endStr = `${y}${m}${d}T120000`;
  const stamp = `${y}${m}${d}T090000Z`;

  const icsContent = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    `PRODID:-//${APP_CONFIG.brandName}//${APP_CONFIG.ownerName}//ES`,
    "CALSCALE:GREGORIAN",
    "BEGIN:VEVENT",
    `UID:${Date.now()}@hostsaroundoaxaca.com`,
    `DTSTAMP:${stamp}`,
    `DTSTART:${startStr}`,
    `DTEND:${endStr}`,
    `SUMMARY:${title}`,
    `DESCRIPTION:${description.replace(/\n/g, "\\n")}`,
    `ORGANIZER;CN="${APP_CONFIG.brandName} (${APP_CONFIG.ownerName})":mailto:${APP_CONFIG.ownerEmail}`,
    "END:VEVENT",
    "END:VCALENDAR"
  ].join("\r\n");

  const blob = new Blob([icsContent], { type: "text/calendar;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `${title.toLowerCase().replace(/[^a-z0-9]+/g, "-")}.ics`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

function applyTranslations() {
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    el.textContent = t(el.getAttribute("data-i18n"));
  });
  document.getElementById("toggle-lang-btn").textContent = state.lang === "es" ? "EN" : "ES";
  document.getElementById("menu-spotify-podcast").href = APP_CONFIG.spotifyPodcastUrl;
  document.getElementById("menu-spotify-playlist").href = APP_CONFIG.spotifyPlaylistUrl;
  document.getElementById("menu-whatsapp-cta").href = whatsappLink("Tengo un problema / Necesito ayuda");
}

function showView(viewId) {
  ["view-catalog", "view-tour", "view-calendar"].forEach((id) => {
    document.getElementById(id).classList.toggle("hidden", id !== viewId);
  });
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function toggleDrawer(open) {
  document.getElementById("nav-drawer").classList.toggle("hidden", !open);
  document.getElementById("menu-backdrop").classList.toggle("hidden", !open);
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
  document.getElementById("routes-count").textContent = ROUTES.length;
  grid.innerHTML = "";

  ROUTES.forEach((route) => {
    const isUnlocked = state.unlocked.includes(route.id);
    const title = state.lang === "es" ? route.title_es : route.title_en;
    const sub = state.lang === "es" ? route.subtitle_es : route.subtitle_en;
    const desc = state.lang === "es" ? route.desc_es : route.desc_en;
    const waMsg = state.lang === "es"
      ? `Hola, me gustaría recibir más información sobre el recorrido "${route.title_es}".`
      : `Hello, I would like more information about the "${route.title_en}" tour.`;

    const card = document.createElement("article");
    card.className = "route-card";
    card.innerHTML = `
      <div class="route-cover">
        <div class="route-tags">
          <span class="pill">⏱ ${route.duration}</span>
          <span class="pill ${isUnlocked ? "unlocked" : ""}">
            ${isUnlocked ? t("unlockedStatus") : `${route.stops.length} ${t("stopsCountLabel")}`}
          </span>
        </div>
        <div><span class="hero-kicker">HOSTS AROUND OAXACA</span></div>
      </div>
      <div class="route-body">
        <h3>${title}</h3>
        <div class="route-route-line">${sub}</div>
        <p>${desc}</p>
        <div class="route-footer">
          <span class="price-tag">$${route.price_mxn} MXN</span>
          <div class="route-actions-row">
            <a class="btn-whatsapp" href="${whatsappLink(waMsg)}" target="_blank" rel="noopener noreferrer">
              ${WHATSAPP_SVG} <span>${t("moreInfoBtn")}</span>
            </a>
            <button class="btn-primary" data-open-route="${route.id}">
              ${isUnlocked ? t("openRouteBtn") : t("exploreBtn")}
            </button>
          </div>
        </div>
      </div>
    `;
    grid.appendChild(card);
  });

  grid.querySelectorAll("[data-open-route]").forEach((btn) => {
    btn.addEventListener("click", () => openTour(btn.getAttribute("data-open-route")));
  });
}

function openUnlockModal(route) {
  document.getElementById("modal-route-title").textContent = state.lang === "es" ? route.title_es : route.title_en;
  document.getElementById("modal-price-tag").textContent = `$${route.price_mxn} MXN / $${route.price_usd || 20} USD`;
  document.getElementById("code-feedback").textContent = "";
  document.getElementById("unlock-modal").classList.remove("hidden");
}

function openTour(routeId) {
  state.activeRouteId = routeId;
  const route = ROUTES.find((r) => r.id === routeId);
  if (!route) return;
  showView("view-tour");

  const title = state.lang === "es" ? route.title_es : route.title_en;
  const sub = state.lang === "es" ? route.subtitle_es : route.subtitle_en;
  const desc = state.lang === "es" ? route.desc_es : route.desc_en;
  const transport = state.lang === "es" ? route.transport_es : route.transport_en;
  const courtesy = state.lang === "es" ? route.courtesy_es : route.courtesy_en;
  const custom = state.lang === "es" ? route.custom_es : route.custom_en;
  const waMsg = state.lang === "es"
    ? `Hola, me gustaría recibir más información sobre el recorrido "${route.title_es}".`
    : `Hello, I would like more information about the "${route.title_en}" tour.`;

  document.getElementById("tour-header-card").innerHTML = `
    <span class="hero-kicker">${sub}</span>
    <h2>${title}</h2>
    <p style="margin-top:8px; color: var(--tinta-suave);">${desc}</p>
    <div style="margin-top:14px; display:flex; gap:10px; flex-wrap:wrap;">
      <a class="btn-whatsapp" href="${whatsappLink(waMsg)}" target="_blank" rel="noopener noreferrer">
        ${WHATSAPP_SVG} <span>${t("moreInfoBtn")}</span>
      </a>
      <button id="tour-add-ics" class="btn-secondary">📅 ${t("addAppleCal")}</button>
    </div>
    <div class="tour-meta-grid">
      <div class="meta-box"><strong>⏱ ${t("durationLabel")}</strong>${route.duration}</div>
      <div class="meta-box"><strong>🚐 ${t("transportLabel")}</strong>${transport}</div>
      <div class="meta-box"><strong>🎁 ${t("courtesyLabel")}</strong>${courtesy}</div>
      <div class="meta-box"><strong>✨ ${t("customLabel")}</strong>${custom}</div>
    </div>
  `;

  document.getElementById("tour-add-ics").addEventListener("click", () => {
    downloadIcsEvent(title, `${desc} — ${APP_CONFIG.brandName}`, new Date());
  });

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
      <p style="font-size:0.82rem; opacity:0.88;">${isUnlocked ? "GPS + Audio + Descarga Offline disponibles" : t("unlockDesc")}</p>
    </div>
    <div style="display:flex; gap:8px; flex-wrap:wrap;">
      ${!isUnlocked ? `<button id="open-unlock-modal" class="btn-primary" style="border:1px solid var(--pergamino);">${t("unlockBtn")}</button>` : ""}
      <button id="download-offline-btn" class="btn-secondary">${isOffline ? t("offlineReady") : t("offlineBtn")}</button>
    </div>
  `;

  const unlockBtn = document.getElementById("open-unlock-modal");
  if (unlockBtn) unlockBtn.addEventListener("click", () => openUnlockModal(route));

  document.getElementById("download-offline-btn").addEventListener("click", () => {
    if (!isUnlocked) return openUnlockModal(route);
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
    const name = state.lang === "es" ? stop.name_es : stop.name_en;
    const desc = state.lang === "es" ? stop.desc_es : stop.desc_en;

    const item = document.createElement("div");
    item.className = `stop-item ${state.activeStopIndex === idx && state.isPlaying ? "active-stop" : ""}`;
    item.innerHTML = `
      <div class="stop-number">${idx + 1}</div>
      <div class="stop-main"><h4>${name}</h4><p>${desc}</p></div>
      <button class="stop-play-btn ${isUnlocked ? "" : "cta-unlock"}" data-play-stop="${idx}">
        ${isUnlocked ? `▶ ${t("listenStop")}` : `🔓 ${t("unlockCtaStop")}`}
      </button>
    `;
    list.appendChild(item);
  });

  list.querySelectorAll("[data-play-stop]").forEach((btn) => {
    btn.addEventListener("click", () => triggerStopAudio(Number(btn.getAttribute("data-play-stop")), false));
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

  if (state.mapInstance) state.mapInstance.remove();
  const first = route.stops[0] || { lat: 16.95, lng: -96.47 };
  state.mapInstance = L.map("tour-map").setView([first.lat, first.lng], 11);
  L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", { attribution: "&copy; OpenStreetMap" }).addTo(state.mapInstance);

  const coords = [];
  route.stops.forEach((stop, idx) => {
    coords.push([stop.lat, stop.lng]);
    L.circle([stop.lat, stop.lng], { color: "#7A1344", fillColor: "#A33638", fillOpacity: 0.22, radius: 450 }).addTo(state.mapInstance);
    L.marker([stop.lat, stop.lng]).addTo(state.mapInstance).bindPopup(`<strong>${idx + 1}. ${state.lang === "es" ? stop.name_es : stop.name_en}</strong>`);
  });

  if (coords.length > 1) {
    L.polyline(coords, { color: "#2A4B7C", weight: 4, dashArray: "6, 8" }).addTo(state.mapInstance);
    state.mapInstance.fitBounds(coords, { padding: [25, 25] });
  }
}

function simulateGpsArrival(stopIdx) {
  const route = ROUTES.find((r) => r.id === state.activeRouteId);
  if (!route || !route.stops[stopIdx]) return;
  const stop = route.stops[stopIdx];
  if (state.mapInstance) state.mapInstance.setView([stop.lat, stop.lng], 15);
  document.getElementById("gps-status-text").textContent = `📍 Geovalla activada: ${state.lang === "es" ? stop.name_es : stop.name_en}`;
  if (document.getElementById("auto-gps-toggle").checked) triggerStopAudio(stopIdx, true);
}

function triggerStopAudio(stopIdx, fromGps) {
  const route = ROUTES.find((r) => r.id === state.activeRouteId);
  if (!route) return;
  const stop = route.stops[stopIdx];
  if (!state.unlocked.includes(route.id)) return openUnlockModal(route);

  state.activeStopIndex = stopIdx;
  state.isPlaying = true;
  state.progress = 0;

  document.body.classList.add("dock-open");
  document.getElementById("audio-dock").classList.remove("hidden");
  document.getElementById("dock-stop-title").textContent = `${stopIdx + 1}. ${state.lang === "es" ? stop.name_es : stop.name_en}`;
  document.getElementById("dock-stop-sub").textContent = state.lang === "es" ? route.title_es : route.title_en;
  document.getElementById("dock-trigger-badge").textContent = fromGps ? t("triggeredGps") : t("manualPlay");
  document.getElementById("dock-play-pause").textContent = "⏸";

  playAmbientTone(stop.freq || 320);
  renderStopsList(route);

  clearInterval(state.progressTimer);
  state.progressTimer = setInterval(() => {
    if (!state.isPlaying) return;
    state.progress += 1;
    document.getElementById("dock-progress").value = state.progress;
    const secs = Math.floor((state.progress / 100) * 90);
    document.getElementById("dock-current-time").textContent = `${String(Math.floor(secs / 60)).padStart(2, "0")}:${String(secs % 60).padStart(2, "0")}`;
    if (state.progress >= 100) stopAudio();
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
  } catch (e) {}
}

function stopOscillator() {
  if (state.oscillator) {
    try { state.oscillator.stop(); state.oscillator.disconnect(); } catch (e) {}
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
  const route = ROUTES.find((r) => r.id === state.activeRouteId);
  document.getElementById("unlock-modal").classList.add("hidden");
  renderAccessPanel(route);
  renderStopsList(route);
  renderCatalog();
}

document.addEventListener("DOMContentLoaded", () => {
  const now = new Date();
  document.getElementById("cal-day").value = now.getDate();
  document.getElementById("cal-month").value = now.getMonth();
  document.getElementById("cal-year").value = now.getFullYear();

  document.querySelectorAll("[data-select-lang]").forEach((btn) => {
    btn.addEventListener("click", () => selectLanguage(btn.getAttribute("data-select-lang")));
  });

  if (state.lang) selectLanguage(state.lang);

  document.getElementById("toggle-lang-btn").addEventListener("click", () => {
    selectLanguage(state.lang === "es" ? "en" : "es");
    if (state.activeRouteId && !document.getElementById("view-tour").classList.contains("hidden")) {
      openTour(state.activeRouteId);
    }
  });

  document.getElementById("open-menu-btn").addEventListener("click", () => toggleDrawer(true));
  document.getElementById("close-menu-btn").addEventListener("click", () => toggleDrawer(false));
  document.getElementById("menu-backdrop").addEventListener("click", () => toggleDrawer(false));

  document.getElementById("menu-tours").addEventListener("click", () => {
    toggleDrawer(false);
    showView("view-catalog");
    renderCatalog();
  });

  document.getElementById("menu-calendar").addEventListener("click", () => {
    toggleDrawer(false);
    showView("view-calendar");
  });

  ["menu-spotify-podcast", "menu-spotify-playlist", "menu-whatsapp-cta"].forEach((id) => {
    const el = document.getElementById(id);
    if (el) {
      el.addEventListener("click", () => toggleDrawer(false));
    }
  });

  document.addEventListener("visibilitychange", () => {
    if (!document.hidden) toggleDrawer(false);
  });

  document.getElementById("nav-home").addEventListener("click", () => { showView("view-catalog"); renderCatalog(); });
  document.getElementById("back-to-catalog").addEventListener("click", () => { showView("view-catalog"); renderCatalog(); });
  document.getElementById("back-from-cal").addEventListener("click", () => { showView("view-catalog"); renderCatalog(); });

  document.getElementById("tonal-form").addEventListener("submit", (e) => {
    e.preventDefault();
    const d = Number(document.getElementById("cal-day").value);
    const m = Number(document.getElementById("cal-month").value);
    const y = Number(document.getElementById("cal-year").value);
    const corr = document.getElementById("cal-correlation").value;
    const res = calculateTonalName(d, m, y, corr);

    const signLabel = state.lang === "es" ? res.sign.es : res.sign.en;
    const signDesc = state.lang === "es" ? res.sign.desc_es : res.sign.desc_en;
    const trecenaLabel = state.lang === "es" ? res.trecenaSign.es : res.trecenaSign.en;
    const nightDesc = state.lang === "es" ? res.nightLord.desc_es : res.nightLord.desc_en;

    const imgEl = document.getElementById("tonal-img");
    const fallbackEl = document.getElementById("tonal-svg-fallback");
    fallbackEl.innerHTML = `<div style="text-align:center;"><strong style="font-size:2rem; display:block; line-height:1;">${res.numeral}</strong><small style="font-size:0.72rem; letter-spacing:0.08em; text-transform:uppercase;">${res.sign.nahuatl}</small></div>`;
    fallbackEl.classList.remove("hidden");
    imgEl.classList.add("hidden");

    imgEl.onload = () => {
      imgEl.classList.remove("hidden");
      fallbackEl.classList.add("hidden");
    };
    imgEl.onerror = () => {
      imgEl.classList.add("hidden");
      fallbackEl.classList.remove("hidden");
    };
    imgEl.alt = `${res.sign.nahuatl} (${signLabel})`;
    imgEl.src = `img/signos/${res.sign.slug}.png`;

    document.getElementById("tonal-corr-label").textContent = res.corrLabel.toUpperCase();
    document.getElementById("tonal-name").textContent = `${res.numeral} ${res.sign.nahuatl} (${signLabel})`;
    document.getElementById("tonal-trecena").textContent = `1 ${res.trecenaSign.nahuatl} (${trecenaLabel})`;
    document.getElementById("tonal-xihuitl").textContent = res.xihuitlLabel;
    document.getElementById("tonal-yoaltecuhtli").textContent = res.nightLord.name;
    document.getElementById("tonal-meaning").textContent = signDesc;
    document.getElementById("tonal-night-desc").textContent = `Yoaltecuhtli — ${res.nightLord.name}: ${nightDesc}`;

    document.getElementById("tonal-result").classList.remove("hidden");
  });

  document.getElementById("tonal-view-tours-btn").addEventListener("click", () => {
    showView("view-catalog");
    renderCatalog();
  });

  document.getElementById("dock-play-pause").addEventListener("click", () => {
    state.isPlaying ? stopAudio() : triggerStopAudio(state.activeStopIndex, false);
  });
  document.getElementById("dock-prev").addEventListener("click", () => {
    if (state.activeStopIndex > 0) triggerStopAudio(state.activeStopIndex - 1, false);
  });
  document.getElementById("dock-next").addEventListener("click", () => {
    const route = ROUTES.find((r) => r.id === state.activeRouteId);
    if (route && state.activeStopIndex < route.stops.length - 1) triggerStopAudio(state.activeStopIndex + 1, false);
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
    if (state.codes.includes(val)) {
      feedback.style.color = "var(--verde-wa)";
      feedback.textContent = t("validCode");
      setTimeout(unlockCurrentRoute, 650);
    } else {
      feedback.style.color = "var(--rojo-mural)";
      feedback.textContent = t("invalidCode");
    }
  });

  document.querySelectorAll("[data-sim-pay]").forEach((btn) => btn.addEventListener("click", unlockCurrentRoute));
});
