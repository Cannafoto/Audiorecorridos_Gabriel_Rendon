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
  {
    slug: "cipactli", nahuatl: "Cipactli", es: "Lagarto", en: "Crocodile",
    desc_es: "En la memoria de los antiguos abuelos, Cipactli es el primer aliento del mundo: la criatura primordial sobre la que nació la tierra. Quien camina bajo este signo lleva la chispa de los comienzos; es un día para sembrar con valentía aquello que deseas ver crecer durante muchos ciclos.",
    desc_en: "In the memory of the elders, Cipactli is the world's first breath: the primordial creature upon which the earth was born. Those who walk under this sign carry the spark of beginnings; it is a day to bravely plant what you wish to see grow across many cycles."
  },
  {
    slug: "ehecatl", nahuatl: "Ehecatl", es: "Viento", en: "Wind",
    desc_es: "Como el viento que baja de la sierra y barre las nubes sobre los valles, Ehecatl trae el aliento de la palabra y del cambio. Quien nace en este día suele tener un espíritu inquieto y curioso, capaz de abrir caminos nuevos donde otros solo ven muros.",
    desc_en: "Like the wind descending from the mountains to sweep the clouds over the valleys, Ehecatl brings the breath of speech and change. Those born on this day carry a restless, curious spirit, able to open new paths where others see only walls."
  },
  {
    slug: "calli", nahuatl: "Calli", es: "Casa", en: "House",
    desc_es: "Al caer la tarde, el fuego del hogar reúne las historias de la familia. Calli representa ese refugio sagrado donde la memoria se guarda y el espíritu descansa. Es un día para honrar tus raíces, cuidar el espacio que habitas y fortalecer los lazos que te sostienen.",
    desc_en: "As evening falls, the hearth fire gathers the stories of the family. Calli represents that sacred shelter where memory is kept and the spirit rests. It is a day to honor your roots, tend the space you inhabit, and strengthen the bonds that hold you."
  },
  {
    slug: "cuetzpalin", nahuatl: "Cuetzpalin", es: "Lagartija", en: "Lizard",
    desc_es: "Ágil bajo el sol de mediodía, la lagartija conoce cada grieta de la piedra y cada destello de calor. Cuetzpalin habla
