/* Configuración general de la marca y enlaces externos */
const APP_CONFIG = {
  brandName: "Hosts around Oaxaca",
  ownerName: "Gabo Rendón",
  ownerEmail: "hosts.around.oaxaca@gmail.com",
  whatsappNumber: "529511277155",
  instagramHandle: "@gabrielrendonmx",
  instagramUrl: "https://www.instagram.com/gabrielrendonmx",
  logoPath: "img/host-around-oaxaca-violeta.png",
  spotifyPodcastUrl: "https://open.spotify.com/show/7BpJ1itoPi8gdVQYtOlhi8?si=44dc611022aa4981",
  spotifyPlaylistUrl: "https://open.spotify.com/playlist/6b6Wprdm0Jtfig7j030E6X?si=de15e65f600f4e2a"
};

const WHATSAPP_SVG = `<svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor" aria-hidden="true"><path d="M20.52 3.48A11.86 11.86 0 0 0 12.06 0C5.49 0 .14 5.35.14 11.92c0 2.1.55 4.15 1.6 5.96L0 24l6.3-1.65a11.88 11.88 0 0 0 5.76 1.47h.01c6.57 0 11.92-5.35 11.92-11.92 0-3.18-1.24-6.17-3.47-8.42zM12.07 21.8h-.01a9.87 9.87 0 0 1-5.03-1.38l-.36-.21-3.74.98 1-3.65-.24-.37a9.86 9.86 0 0 1-1.51-5.25c0-5.45 4.44-9.89 9.9-9.89 2.64 0 5.13 1.03 6.99 2.9a9.82 9.82 0 0 1 2.9 7c0 5.45-4.44 9.87-9.9 9.87zm5.43-7.41c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.61-.92-2.2-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.8.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.22 3.08c.15.2 2.1 3.2 5.08 4.49.71.31 1.26.49 1.69.63.71.22 1.36.19 1.87.12.57-.08 1.76-.72 2.01-1.41.25-.7.25-1.29.17-1.41-.07-.12-.27-.2-.57-.35z"/></svg>`;

/* Catálogo de los 20 signos del Tonalpohualli */
const TONAL_SIGNS = [
  { slug: "cipactli", nahuatl: "Cipactli", es: "Lagarto", en: "Crocodile", desc_es: "En la memoria de los antiguos abuelos, Cipactli es el primer aliento del mundo: la criatura primordial sobre la que nació la tierra. Quien camina bajo este signo lleva la chispa de los comienzos; es un día para sembrar con valentía aquello que deseas ver crecer durante muchos ciclos.", desc_en: "In the memory of the elders, Cipactli is the world's first breath: the primordial creature upon which the earth was born. Those who walk under this sign carry the spark of beginnings; it is a day to bravely plant what you wish to see grow across many cycles." },
  { slug: "ehecatl", nahuatl: "Ehecatl", es: "Viento", en: "Wind", desc_es: "Como el viento que baja de la sierra y barre las nubes sobre los valles, Ehecatl trae el aliento de la palabra y del cambio. Quien nace en este día suele tener un espíritu inquieto y curioso, capaz de abrir caminos nuevos donde otros solo ven muros.", desc_en: "Like the wind descending from the mountains to sweep the clouds over the valleys, Ehecatl brings the breath of speech and change. Those born on this day carry a restless, curious spirit, able to open new paths where others see only walls." },
  { slug: "calli", nahuatl: "Calli", es: "Casa", en: "House", desc_es: "Al caer la tarde, el fuego del hogar reúne las historias de la familia. Calli representa ese refugio sagrado donde la memoria se guarda y el espíritu descansa. Es un día para honrar tus raíces, cuidar el espacio que habitas y fortalecer los lazos que te sostienen.", desc_en: "As evening falls, the hearth fire gathers the stories of the family. Calli represents that sacred shelter where memory is kept and the spirit rests. It is a day to honor your roots, tend the space you inhabit, and strengthen the bonds that hold you." },
  { slug: "cuetzpalin", nahuatl: "Cuetzpalin", es: "Lagartija", en: "Lizard", desc_es: "Ágil bajo el sol de mediodía, la lagartija conoce cada grieta de la piedra y cada destello de calor. Cuetzpalin habla de vitalidad despierta, ingenio rápido y fortuna en el trabajo. Recuerda que la verdadera fuerza también sabe moverse con ligereza.", desc_en: "Agile beneath the midday sun, the lizard knows every crevice of the stone and every flash of warmth. Cuetzpalin speaks of awake vitality, quick wit, and good fortune in craft. It reminds us that true strength also knows how to move lightly." },
  { slug: "coatl", nahuatl: "Coatl", es: "Serpiente", en: "Serpent", desc_es: "La serpiente avanza en silencio, sintiendo el latido de la tierra y renovando su piel cuando el ciclo lo pide. Coatl es energía en movimiento, sabiduría práctica y transformación constante. Un día ideal para soltar lo que ya cumplió su tiempo y caminar con firmeza.", desc_en: "The serpent moves in silence, feeling the pulse of the earth and shedding its skin when the cycle calls for it. Coatl is energy in motion, practical wisdom, and constant renewal. An ideal day to release what has served its time and walk forward steadily." },
  { slug: "miquiztli", nahuatl: "Miquiztli", es: "Muerte", en: "Death", desc_es: "Para los pueblos antiguos, Miquiztli nunca fue un final frío, sino el umbral silencioso donde una etapa se cierra para que otra florezca. Es un día de profunda intuición y cercanía con quienes nos precedieron; invita a mirar con calma y agradecer el camino recorrido.", desc_en: "For the ancient peoples, Miquiztli was never a cold ending, but the quiet threshold where one stage closes so another may bloom. A day of deep intuition and closeness with those who came before us; it invites calm reflection and gratitude for the path walked." },
  { slug: "mazatl", nahuatl: "Mazatl", es: "Venado", en: "Deer", desc_es: "El venado escucha el bosque antes de que nadie más note el paso del viento. Mazatl simboliza la sensibilidad, la gracia y el espíritu libre que busca horizontes amplios. Quien lleva este signo suele intuir el camino correcto mucho antes de verlo trazado.", desc_en: "The deer listens to the forest before anyone else notices the stirring of the wind. Mazatl symbolizes sensitivity, grace, and a free spirit seeking wide horizons. Those who carry this sign often sense the right path long before it is laid out before them." },
  { slug: "tochtli", nahuatl: "Tochtli", es: "Conejo", en: "Rabbit", desc_es: "En las noches claras, los antiguos veían la silueta del conejo dibujada sobre la luna llena. Tochtli celebra la cosecha, la alegría compartida y la abundancia que nace del esfuerzo en comunidad. Un día para brindar, crear y agradecer los frutos del camino.", desc_en: "On clear nights, the elders saw the silhouette of the rabbit etched across the full moon. Tochtli celebrates the harvest, shared joy, and the abundance born of community effort. A day to toast, create, and give thanks for the fruits of the journey." },
  { slug: "atl", nahuatl: "Atl", es: "Agua", en: "Water", desc_es: "El agua no pelea contra la piedra: la rodea, la pule y con el tiempo abre cañadas enteras. Atl es el signo de las emociones sinceras, la purificación y la fluidez. Enseña que la serenidad también tiene el poder de transformar el paisaje.", desc_en: "Water does not fight the stone: it flows around it, polishes it, and in time carves entire canyons. Atl is the sign of honest emotion, purification, and fluidity. It teaches that serenity holds the power to reshape the landscape." },
  { slug: "itzcuintli", nahuatl: "Itzcuintli", es: "Perro", en: "Dog", desc_es: "En las viejas historias, el perro fiel es quien guía el alma a través de los ríos oscuros hasta encontrar el descanso. Itzcuintli representa la lealtad inquebrantable, el afecto sincero y la protección. Es un día para valorar a quienes caminan a tu lado sin condiciones.", desc_en: "In the old stories, the faithful dog guides the soul across dark rivers until it finds rest. Itzcuintli represents unwavering loyalty, sincere affection, and protection. It is a day to cherish those who walk beside you unconditionally." },
  { slug: "ozomatli", nahuatl: "Ozomatli", es: "Mono", en: "Monkey", desc_es: "Donde hay música, risa y manos que dan forma al barro o al color, ahí se siente el espíritu de Ozomatli. Es el signo de los artistas, los narradores y las mentes creativas que transforman lo cotidiano en algo memorable. Un día para jugar, crear y compartir tu voz.", desc_en: "Where there is music, laughter, and hands shaping clay or color, the spirit of Ozomatli is felt. It is the sign of artists, storytellers, and creative minds that turn the everyday into something memorable. A day to play, create, and share your voice." },
  { slug: "malinalli", nahuatl: "Malinalli", es: "Hierba", en: "Grass", desc_es: "Aunque el viento la doble o la sequía la ponga a prueba, la hierba del campo siempre vuelve a brotar cuando caen las primeras lluvias. Malinalli habla de resiliencia, sanación y persistencia silenciosa. Recuerda que incluso en los días difíciles, la vida encuentra cómo regresar.", desc_en: "Though the wind bends it or drought tests it, the wild grass always sprouts again when the first rains fall. Malinalli speaks of resilience, healing, and quiet persistence. It reminds us that even on hard days, life finds a way to return." },
  { slug: "acatl", nahuatl: "Acatl", es: "Caña", en: "Reed", desc_es: "La caña crece derecha buscando la luz, firme en la raíz y flexible ante la tormenta. Acatl es el signo de la rectitud, la justicia y la palabra verdadera. Invita a actuar con claridad de propósito y a sostener aquello en lo que crees.", desc_en: "The reed grows straight toward the light, firm at the root yet flexible in the storm. Acatl is the sign of integrity, justice, and truthful speech. It invites you to act with clarity of purpose and stand by what you believe." },
  { slug: "ocelotl", nahuatl: "Ocelotl", es: "Jaguar", en: "Jaguar", desc_es: "Dueño de la noche y del monte profundo, el jaguar no necesita hacer ruido para imponer respeto. Ocelotl encarna la valentía serena, la intuición aguda y la fuerza interior que aparece cuando más la necesitas. Un día para confiar en tu propio paso.", desc_en: "Master of the night and the deep mountain, the jaguar needs no noise to command respect. Ocelotl embodies calm courage, sharp intuition, and the inner strength that rises when you need it most. A day to trust your own stride." },
  { slug: "cuauhtli", nahuatl: "Cuauhtli", es: "Águila", en: "Eagle", desc_es: "Desde lo alto del cielo, el águila contempla el valle entero sin perder de vista el detalle mínimo sobre la tierra. Cuauhtli representa la visión elevada, la libertad y la valentía de mirar hacia adelante. Es un día para tomar perspectiva y volar más alto.", desc_en: "From high in the sky, the eagle beholds the entire valley without losing sight of the smallest detail below. Cuauhtli represents elevated vision, freedom, and the courage to look ahead. A day to gain perspective and soar higher." },
  { slug: "cozcacuauhtli", nahuatl: "Cozcacuauhtli", es: "Zopilote", en: "Vulture", desc_es: "A menudo incomprendido, el zopilote cumple la noble tarea de limpiar la tierra y devolver el equilibrio al paisaje. Cozcacuauhtli es el signo de la experiencia, la longevidad y la sabiduría que solo llega con los años. Un día para aprender de lo vivido y soltar lo que sobra.", desc_en: "Often misunderstood, the vulture performs the noble task of cleansing the earth and restoring balance to the landscape. Cozcacuauhtli is the sign of experience, longevity, and the wisdom that comes only with years. A day to learn from what has passed and let go of excess." },
  { slug: "ollin", nahuatl: "Ollin", es: "Movimiento", en: "Movement", desc_es: "Todo en el cosmos oaxaqueño y mesoamericano late al ritmo de Ollin: el sol que cruza el cielo, la sangre en las venas, la tierra que respira. Es un día de pulso vivo, decisiones importantes y equilibrio en medio del cambio.", desc_en: "Everything in the Oaxacan and Mesoamerican cosmos beats to the rhythm of Ollin: the sun crossing the sky, blood in the veins, the breathing earth. It is a day of living pulse, important decisions, and balance in the midst of change." },
  { slug: "tecpatl", nahuatl: "Tecpatl", es: "Pedernal", en: "Flint", desc_es: "La hoja de pedernal es fría, precisa y brillante: no deja espacio a la duda. Tecpatl simboliza la verdad desnuda, el discernimiento y el valor de tomar una decisión clara. Un día para ver las cosas como realmente son y avanzar con honestidad.", desc_en: "The flint blade is cool, precise, and bright: it leaves no room for doubt. Tecpatl symbolizes bare truth, discernment, and the courage to make a clear decision. A day to see things as they truly are and move forward honestly." },
  { slug: "quiahuitl", nahuatl: "Quiahuitl", es: "Lluvia", en: "Rain", desc_es: "Cuando el cielo se oscurece sobre el valle y cae la primera lluvia, la tierra seca despierta en un instante. Quiahuitl trae sustento, alivio después de la espera y regeneración profunda. Es un signo que anuncia frescura y fertilidad para lo que está por nacer.", desc_en: "When the sky darkens over the valley and the first rain falls, the dry earth awakens in an instant. Quiahuitl brings sustenance, relief after waiting, and deep regeneration. A sign that heralds freshness and fertility for what is about to be born." },
  { slug: "xochitl", nahuatl: "Xochitl", es: "Flor", en: "Flower", desc_es: "En el último signo de la cuenta sagrada florece todo lo sembrado a lo largo del camino. Xochitl celebra la belleza, el arte, el canto y la plenitud del momento presente. Recuerda que lo efímero no es menos valioso: por eso mismo merece disfrutarse con el alma abierta.", desc_en: "In the final sign of the sacred count, everything planted along the path comes into bloom. Xochitl celebrates beauty, art, song, and the fullness of the present moment. It reminds us that the fleeting is no less precious—that is precisely why it deserves to be savored with an open soul." }
];

/* Señores de la noche (ciclo de 9) */
const YOALTECUHTLI_LORDS = [
  { name: "Xiuhtecuhtli", desc_es: "Guardián del fuego sagrado en el centro del hogar; su presencia enciende la claridad y resguarda la memoria durante la noche.", desc_en: "Guardian of the sacred fire at the center of the hearth; his presence kindles clarity and shelters memory through the night." },
  { name: "Itztli", desc_es: "Señor del cuchillo de obsidiana; invita a mirar las sombras con honestidad y a sostener la firmeza de espíritu.", desc_en: "Lord of the obsidian blade; invites looking at shadows honestly and holding firmness of spirit." },
  { name: "Piltzintecuhtli", desc_es: "El joven sol que aguarda el amanecer; acompaña los nuevos comienzos con energía serena y esperanza.", desc_en: "The young sun awaiting dawn; accompanies new beginnings with calm energy and hope." },
  { name: "Centeotl", desc_es: "Deidad del maíz tierno; nos recuerda la paciencia de la milpa y la abundancia que se cultiva día a día.", desc_en: "Deity of tender maize; reminds us of the patience of the cornfield and the abundance cultivated day by day." },
  { name: "Mictlantecuhtli", desc_es: "Señor del lugar del reposo; bajo su cuidado la noche es un tiempo de silencio, respeto a los ancestros y renovación.", desc_en: "Lord of the place of rest; under his care the night is a time of silence, respect for ancestors, and renewal." },
  { name: "Chalchiuhtlicue", desc_es: "La de la falda de jade, señora de ríos y manantiales; trae calma emocional, fluidez y limpieza del espíritu.", desc_en: "She of the jade skirt, lady of rivers and springs; brings emotional calm, fluidity, and cleansing of the spirit." },
  { name: "Tlazolteotl", desc_es: "Purificadora nocturna; escucha lo que pesa en el corazón y ayuda a transformar los tropiezos en aprendizaje.", desc_en: "Nocturnal purifier; listens to what weighs on the heart and helps turn stumbles into wisdom." },
  { name: "Tepeyollotl", desc_es: "Corazón del monte y eco de la cueva; su energía de jaguar otorga intuición, resguardo y fuerza interior.", desc_en: "Heart of the mountain and echo of the cave; his jaguar energy grants intuition, shelter, and inner strength." },
  { name: "Tlaloc", desc_es: "Señor de las nubes y la lluvia nocturna; riega en silencio las semillas que habrán de brotar con la luz del día.", desc_en: "Lord of clouds and night rain; quietly waters the seeds that will sprout with the light of day." }
];

/* Cargadores del año solar (Xiuhmolpilli / Xihuitl) */
const YEAR_BEARERS = [
  { nahuatl: "Tochtli", es: "Conejo", en: "Rabbit" },
  { nahuatl: "Acatl", es: "Caña", en: "Reed" },
  { nahuatl: "Tecpatl", es: "Pedernal", en: "Flint" },
  { nahuatl: "Calli", es: "Casa", en: "House" }
];

/* Veintenas del año solar (Xiuhpohualli de 365 días) */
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

/* Convierte una fecha juliana o gregoriana a Número de Día Juliano (JDN) */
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

/* Normaliza una fecha del calendario y detecta si el día introducido se desbordó */
function normalizeInputDate(day, monthIndex, year) {
  const dt = new Date(year, monthIndex, day);
  const isValid =
    dt.getFullYear() === year &&
    dt.getMonth() === monthIndex &&
    dt.getDate() === day;

  return {
    isValid,
    day: dt.getDate(),
    monthIndex: dt.getMonth(),
    year: dt.getFullYear(),
    dateObj: dt
  };
}

/* Calcula Tonalli, Trecena, Xihuitl (año solar), Yoaltecuhtli y Xiuhpohualli */
function calculateTonalName(day, monthIndex, year, corrKey) {
  const jdn = toJulianDay(year, monthIndex, day);

  // Punto de referencia en calendario gregoriano (07/06/1993):
  // Tonalli: 4 Calli | Trecena: 1 Xochitl | Xihuitl: 7 Calli
  // Yoaltecuhtli: Tlazolteotl | Xiuhpohualli: 20 Ochpaniztli
  const baseJdn = toJulianDay(1993, 5, 7);
  const offset = (CORRELATIONS[corrKey] || CORRELATIONS.caso).offset;
  const diff = (jdn - baseJdn) + offset;

  // 1. Tonalli (Tonalpohualli: ciclo de 13 numerales x 20 signos)
  const numeral = (((3 + diff) % 13) + 13) % 13 + 1;
  const signIdx = (((2 + diff) % 20) + 20) % 20;
  const sign = TONAL_SIGNS[signIdx];

  // 2. Trecena (inicio de la veintena de 13 días con numeral 1)
  const trecenaSignIdx = (((signIdx - (numeral - 1)) % 20) + 20) % 20;

  // 3. Yoaltecuhtli (ciclo continuo de 9 señores de la noche)
  const nightIdx = (((6 + diff) % 9) + 9) % 9;
  const nightLord = YOALTECUHTLI_LORDS[nightIdx];

  // 4. Xiuhpohualli (ciclo solar de 365 días: 18 veintenas + 5 nemontemi)
  const rawSolarDay = 219 + diff;
  const xihuitlDay = ((rawSolarDay % 365) + 365) % 365;
  const veintenaIdx = Math.min(Math.floor(xihuitlDay / 20), 18);
  const dayInVeintena = (xihuitlDay % 20) + 1;
  const xiuhpohualliLabel = `${dayInVeintena} - ${XIHUITL_VEINTENAS[veintenaIdx]}`;

  // 5. Xihuitl (año solar: ciclo de 52 años con 4 cargadores x 13 numerales)
  const yearOffset = Math.floor(rawSolarDay / 365);
  const yearNumeral = (((6 + yearOffset) % 13) + 13) % 13 + 1;
  const yearBearerIdx = (((3 + yearOffset) % 4) + 4) % 4;
  const yearBearer = YEAR_BEARERS[yearBearerIdx];

  return {
    numeral,
    sign,
    trecenaSign: TONAL_SIGNS[trecenaSignIdx],
    yearNumeral,
    yearBearer,
    nightLord,
    xiuhpohualliLabel,
    corrLabel: (CORRELATIONS[corrKey] || CORRELATIONS.caso).label
  };
}

/* Textos de interfaz en español e inglés */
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
    calDesc: "Descubre el numeral, signo, trecena, año solar y señor de la noche según la cuenta sagrada (Tonalpohualli) y el calendario solar (Xiuhpohualli).",
    calDayLabel: "Día",
    calMonthLabel: "Mes",
    calYearLabel: "Año",
    calCorrLabel: "Correlación calendárica",
    calSubmitBtn: "Calcular Nombre Calendárico",
    calExplainHeading: "Significado de este día",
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
    themePickerLabel: "Estilo para guardar o compartir:",
    themeCochinilla: "Grana cochinilla",
    themeAnil: "Azul añil",
    themePergamino: "Pergamino",
    shareBtn: "Compartir / Guardar imagen",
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
    calDesc: "Discover your day number, sign, trecena, solar year, and lord of the night according to the sacred count (Tonalpohualli) and solar calendar (Xiuhpohualli).",
    calDayLabel: "Day",
    calMonthLabel: "Month",
    calYearLabel: "Year",
    calCorrLabel: "Calendar correlation",
    calSubmitBtn: "Calculate Calendar Name",
    calExplainHeading: "Meaning of this day",
    lblTonalli: "Tonalli",
    subTonalli: "Day",
    lblTrecena: "Trecena",
    subTrecena: "13-day period",
    lblXihuitl: "Xihuitl",
    subXihuitl: "Solar year",
    lblYoaltecuhtli: "Yoaltecuhtli",
    subYoaltecuhtli: "Lord of the Night",
    lblXiuhpohualli: "Xiuhpohualli",
    subXiuhpohualli: "365-day calendar",
    themePickerLabel: "Style to save or share:",
    themeCochinilla: "Cochineal",
    themeAnil: "Indigo blue",
    themePergamino: "Parchment",
    shareBtn: "Share / Save image",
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

/* Catálogo de rutas */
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

/* Estado global en memoria y localStorage */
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
  mapInstance: null,
  lastCalendarQuery: null,
  shareTheme: "cochinilla"
};

function saveState() {
  localStorage.setItem("os_unlocked", JSON.stringify(state.unlocked));
  localStorage.setItem("os_offline", JSON.stringify(state.offlineSaved));
}

function t(key) {
  return (I18N[state.lang || "es"] || {})[key] || key;
}

function formatReadableDate(dateObj) {
  const locale = state.lang === "en" ? "en-US" : "es-MX";
  return dateObj.toLocaleDateString(locale, {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric"
  });
}

function whatsappLink(message) {
  const isAndroid = /Android/i.test(navigator.userAgent);
  const encoded = encodeURIComponent(message);
  if (isAndroid) {
    return `whatsapp://send?phone=${APP_CONFIG.whatsappNumber}&text=${encoded}`;
  }
  return `https://wa.me/${APP_CONFIG.whatsappNumber}?text=${encoded}`;
}

/* Genera y descarga un archivo .ics compatible con Apple Calendar */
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
  const waMenu = document.getElementById("menu-whatsapp-cta");
waMenu.href = whatsappLink("Tengo un problema / Necesito ayuda");
waMenu.innerHTML = `${WHATSAPP_SVG} <span>${t("menuContact")}</span>`;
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

  // Re-renderiza el resultado calendárico si está visible para actualizar el idioma
  if (state.lastCalendarQuery && !document.getElementById("tonal-result").classList.contains("hidden")) {
    renderCalendarResult(state.lastCalendarQuery);
  }
}

/* Renderiza el resultado calendárico en pantalla */
function renderCalendarResult(query) {
  const { norm, corr } = query;
  const res = calculateTonalName(norm.day, norm.monthIndex, norm.year, corr);

  const signLabel = state.lang === "es" ? res.sign.es : res.sign.en;
  const signDesc = state.lang === "es" ? res.sign.desc_es : res.sign.desc_en;
  const trecenaLabel = state.lang === "es" ? res.trecenaSign.es : res.trecenaSign.en;
  const yearLabel = state.lang === "es" ? res.yearBearer.es : res.yearBearer.en;
  const nightDesc = state.lang === "es" ? res.nightLord.desc_es : res.nightLord.desc_en;
  const formattedDate = formatReadableDate(norm.dateObj);

  const warningEl = document.getElementById("tonal-date-warning");
  if (!norm.isValid) {
    warningEl.textContent = state.lang === "es"
      ? `La fecha que escogiste no es válida, por lo que te presentamos ${formattedDate}.`
      : `The date you selected is not valid, so we are showing ${formattedDate}.`;
    warningEl.classList.remove("hidden");
  } else {
    warningEl.classList.add("hidden");
  }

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
  document.getElementById("tonal-name").textContent = `${res.numeral} - ${res.sign.nahuatl} (${signLabel})`;
  document.getElementById("tonal-selected-date").textContent = formattedDate;

  document.getElementById("val-tonalli").textContent = `${res.numeral} - ${res.sign.nahuatl} (${signLabel})`;
  document.getElementById("val-trecena").textContent = `1 - ${res.trecenaSign.nahuatl} (${trecenaLabel})`;
  document.getElementById("val-xihuitl").textContent = `${res.yearNumeral} - ${res.yearBearer.nahuatl} (${yearLabel})`;
  document.getElementById("val-yoaltecuhtli").textContent = res.nightLord.name;
  document.getElementById("val-xiuhpohualli").textContent = res.xiuhpohualliLabel;

  document.getElementById("tonal-meaning").textContent = signDesc;
  document.getElementById("tonal-night-desc").textContent = `Yoaltecuhtli — ${res.nightLord.name}: ${nightDesc}`;

  document.getElementById("tonal-result").classList.remove("hidden");
}

/* Cambia el tema visual de la tarjeta de resultado */
function setShareTheme(theme) {
  state.shareTheme = theme;
  const card = document.getElementById("tonal-result");
  card.classList.remove("theme-cochinilla", "theme-anil", "theme-pergamino");
  card.classList.add(`theme-${theme}`);

  document.querySelectorAll(".swatch-btn").forEach((btn) => {
    btn.classList.toggle("active", btn.getAttribute("data-theme") === theme);
  });
}

/* Carga una imagen y devuelve una promesa para su uso en canvas */
function loadImage(src) {
  return new Promise((resolve) => {
    const img = new Image();
    img.crossOrigin = "anonymous";
    img.onload = () => resolve(img);
    img.onerror = () => resolve(null);
    img.src = src;
  });
}

/* Dibuja texto multilínea centrado dentro de un canvas */
function drawWrappedText(ctx, text, x, y, maxWidth, lineHeight) {
  const words = text.split(" ");
  let line = "";
  let currentY = y;
  for (let i = 0; i < words.length; i++) {
    const testLine = line + words[i] + " ";
    if (ctx.measureText(testLine).width > maxWidth && i > 0) {
      ctx.fillText(line.trim(), x, currentY);
      line = words[i] + " ";
      currentY += lineHeight;
    } else {
      line = testLine;
    }
  }
  ctx.fillText(line.trim(), x, currentY);
  return currentY;
}

/* Genera una imagen PNG descargable o compartible con los resultados y el tema elegido */
async function shareCalendarCard() {
  if (!state.lastCalendarQuery) return;
  const { norm, corr } = state.lastCalendarQuery;
  const res = calculateTonalName(norm.day, norm.monthIndex, norm.year, corr);

  const themes = {
    cochinilla: { bg: "#5E0B2E", fg: "#FFFFFF", sub: "rgba(255,255,255,0.78)", box: "rgba(255,255,255,0.10)", border: "rgba(255,255,255,0.22)", lightLogo: true },
    anil: { bg: "#1D3557", fg: "#FFFFFF", sub: "rgba(255,255,255,0.78)", box: "rgba(255,255,255,0.10)", border: "rgba(255,255,255,0.22)", lightLogo: true },
    pergamino: { bg: "#F5EFE6", fg: "#241914", sub: "#5C4E46", box: "#FFFDF9", border: "#DFD3C3", lightLogo: false }
  };
  const pal = themes[state.shareTheme] || themes.cochinilla;

  const canvas = document.createElement("canvas");
  canvas.width = 1080;
  canvas.height = 1350;
  const ctx = canvas.getContext("2d");

  ctx.fillStyle = pal.bg;
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  // Marco editorial interior
  ctx.strokeStyle = pal.border;
  ctx.lineWidth = 4;
  ctx.strokeRect(48, 48, canvas.width - 96, canvas.height - 96);

  const signLabel = state.lang === "es" ? res.sign.es : res.sign.en;
  const trecenaLabel = state.lang === "es" ? res.trecenaSign.es : res.trecenaSign.en;
  const yearLabel = state.lang === "es" ? res.yearBearer.es : res.yearBearer.en;
  const signDesc = state.lang === "es" ? res.sign.desc_es : res.sign.desc_en;

  ctx.textAlign = "center";
  ctx.fillStyle = pal.sub;
  ctx.font = "600 24px sans-serif";
  ctx.fillText(res.corrLabel.toUpperCase(), 540, 140);

  ctx.fillStyle = pal.fg;
  ctx.font = "700 72px Georgia, serif";
  ctx.fillText(`${res.numeral} - ${res.sign.nahuatl} (${signLabel})`, 540, 230);

  ctx.fillStyle = pal.sub;
  ctx.font = "400 26px sans-serif";
  ctx.fillText(formatReadableDate(norm.dateObj), 540, 282);

  // Glifo central
  const glyphImg = await loadImage(`img/signos/${res.sign.slug}.png`);
  ctx.strokeStyle = pal.border;
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.arc(540, 420, 96, 0, Math.PI * 2);
  ctx.fillStyle = pal.box;
  ctx.fill();
  ctx.stroke();

  if (glyphImg) {
    ctx.drawImage(glyphImg, 470, 350, 140, 140);
  } else {
    ctx.fillStyle = pal.fg;
    ctx.font = "700 68px Georgia, serif";
    ctx.fillText(String(res.numeral), 540, 428);
    ctx.font = "600 20px sans-serif";
    ctx.fillText(res.sign.nahuatl.toUpperCase(), 540, 466);
  }

  // Bloques de los 5 ciclos
  const cells = [
    { label: "Tonalli", value: `${res.numeral} - ${res.sign.nahuatl} (${signLabel})`, x: 96, y: 560, w: 424 },
    { label: "Trecena", value: `1 - ${res.trecenaSign.nahuatl} (${trecenaLabel})`, x: 560, y: 560, w: 424 },
    { label: "Xihuitl", value: `${res.yearNumeral} - ${res.yearBearer.nahuatl} (${yearLabel})`, x: 96, y: 690, w: 424 },
    { label: "Yoaltecuhtli", value: res.nightLord.name, x: 560, y: 690, w: 424 },
    { label: "Xiuhpohualli", value: res.xiuhpohualliLabel, x: 96, y: 820, w: 888 }
  ];

  cells.forEach((c) => {
    ctx.fillStyle = pal.box;
    ctx.fillRect(c.x, c.y, c.w, 108);
    ctx.strokeStyle = pal.border;
    ctx.lineWidth = 2;
    ctx.strokeRect(c.x, c.y, c.w, 108);

    ctx.fillStyle = pal.sub;
    ctx.font = "600 20px sans-serif";
    ctx.fillText(c.label.toUpperCase(), c.x + c.w / 2, c.y + 36);

    ctx.fillStyle = pal.fg;
    ctx.font = "700 28px Georgia, serif";
    ctx.fillText(c.value, c.x + c.w / 2, c.y + 78);
  });

  // Descripción narrativa
  ctx.fillStyle = pal.fg;
  ctx.font = "400 26px Georgia, serif";
  drawWrappedText(ctx, signDesc, 540, 1010, 860, 38);

  // Pie de imagen con logo e Instagram
  const logoImg = await loadImage(APP_CONFIG.logoPath);
  if (logoImg) {
    const logoH = 74;
    const logoW = (logoImg.width / logoImg.height) * logoH;
    if (pal.lightLogo) {
      const off = document.createElement("canvas");
      off.width = logoImg.width;
      off.height = logoImg.height;
      const octx = off.getContext("2d");
      octx.drawImage(logoImg, 0, 0);
      octx.globalCompositeOperation = "source-in";
      octx.fillStyle = "#FFFFFF";
      octx.fillRect(0, 0, off.width, off.height);
      ctx.drawImage(off, 96, 1188, logoW, logoH);
    } else {
      ctx.drawImage(logoImg, 96, 1188, logoW, logoH);
    }
  } else {
    ctx.textAlign = "left";
    ctx.fillStyle = pal.fg;
    ctx.font = "700 30px Georgia, serif";
    ctx.fillText(APP_CONFIG.brandName, 96, 1236);
  }

  ctx.textAlign = "right";
  ctx.fillStyle = pal.sub;
  ctx.font = "600 24px sans-serif";
  ctx.fillText(`IG ${APP_CONFIG.instagramHandle}`, 984, 1236);

  canvas.toBlob(async (blob) => {
    if (!blob) return;
    const fileName = `tonalli-${res.sign.slug}-${norm.year}.png`;
    const file = new File([blob], fileName, { type: "image/png" });

    if (navigator.canShare && navigator.canShare({ files: [file] })) {
      try {
        await navigator.share({
          files: [file],
          title: `${res.numeral} - ${res.sign.nahuatl}`,
          text: `${APP_CONFIG.brandName} • ${APP_CONFIG.instagramHandle}`
        });
        return;
      } catch (e) {
        return;
      }
    }

    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = fileName;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  }, "image/png");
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

function updateDockTimeDisplay() {
  const secs = Math.floor((state.progress / 100) * 90);
  document.getElementById("dock-current-time").textContent =
    `${String(Math.floor(secs / 60)).padStart(2, "0")}:${String(secs % 60).padStart(2, "0")}`;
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
  document.getElementById("dock-progress").value = 0;
  updateDockTimeDisplay();

  playAmbientTone(stop.freq || 320);
  renderStopsList(route);

  clearInterval(state.progressTimer);
  state.progressTimer = setInterval(() => {
    if (!state.isPlaying) return;
    state.progress = Math.min(state.progress + 1, 100);
    document.getElementById("dock-progress").value = state.progress;
    updateDockTimeDisplay();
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

function closeAudioDock() {
  stopAudio();
  state.progress = 0;
  document.getElementById("audio-dock").classList.add("hidden");
  document.body.classList.remove("dock-open");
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

/* Inicialización de eventos del DOM */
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
    if (el) el.addEventListener("click", () => toggleDrawer(false));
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

    const norm = normalizeInputDate(d, m, y);
    state.lastCalendarQuery = { norm, corr };
    renderCalendarResult(state.lastCalendarQuery);
  });

  document.querySelectorAll(".swatch-btn").forEach((btn) => {
    btn.addEventListener("click", () => setShareTheme(btn.getAttribute("data-theme")));
  });

  document.getElementById("share-card-btn").addEventListener("click", shareCalendarCard);

  document.getElementById("tonal-view-tours-btn").addEventListener("click", () => {
    showView("view-catalog");
    renderCatalog();
  });

  // Controles del reproductor flotante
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
  document.getElementById("dock-close-btn").addEventListener("click", closeAudioDock);
  document.getElementById("dock-progress").addEventListener("input", (e) => {
    state.progress = Number(e.target.value);
    updateDockTimeDisplay();
  });

  // Modal de desbloqueo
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
