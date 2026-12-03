export const SITE = {
  url: "https://scoobynobeat.com.br",
  share_message: "Conheça o Scooby no Beat! Ouça e siga:",
  profile: {
    name: "Scooby no Beat",
    handle: "@scoobynobeat",
    tagline: "Joga pro cachorro",
    listeners: "120,5 mil",
    avatar: "/artist.webp",
    spotify_artist_id: "7A3PnERPZhRjBkdoWKzc7H",
    whatsapp_message: "Olá Barreto! Quero contratar um show de Scooby no Beat.",
    booking_label: "Contato para Shows",
    socials: {
      spotify: "https://open.spotify.com/artist/7A3PnERPZhRjBkdoWKzc7H",
      instagram: "https://www.instagram.com/scoobynobeat",
      youtube: "https://www.youtube.com/@scoobynobeat",
      tiktok: "https://www.tiktok.com/@scoobynobeat",
      whatsapp: "https://wa.me/5573982260592",
    },
    marquee_words: [
      "No Beat",
      "Original é Nóis",
      "Scooby",
      "Arrochafunk",
      "Joga Pro Cachorro",
      "Scooby no Beat",
    ],
  },
  links: [
    {
      id: "l1",
      title: "EP. Cachorro na Voz",
      subtitle: "Lançamento • Ouça agora no Sua Música",
      url: "https://suamusica.com.br/CachorroNaVoz",
      image: "/capa_CachorroNaVoz.webp",
      icon: "",
    },
    {
      id: "l2",
      title: "Instagram",
      subtitle: "Bastidores, shows e novidades",
      url: "https://www.instagram.com/scoobynobeat",
      image: "/artist.webp",
      icon: "instagram",
    },
    {
      id: "l3",
      title: "TikTok",
      subtitle: "As Trends do Beat",
      url: "https://www.tiktok.com/@scoobynobeat",
      image: "/link_tiktok.webp",
      icon: "tiktok",
    },
    {
      id: "l4",
      title: "YouTube",
      subtitle: "Clipes e Visualizers",
      url: "https://www.youtube.com/@scoobynobeat",
      image: "/link_youtube.webp",
      icon: "youtube",
    },
    {
      id: "l5",
      title: "Contrate para shows",
      subtitle: "Fale direto no WhatsApp",
      url: "https://wa.me/5573982260592?text=Ol%C3%A1%20Barreto!%20Quero%20contratar%20um%20show%20de%20Scooby%20no%20Beat.",
      image: "/link_whatsapp.webp",
      icon: "whatsapp",
    },
  ],
};

export function shareHref() {
  return `https://wa.me/?text=${encodeURIComponent(`${SITE.share_message} ${SITE.url}`)}`;
}

export function whatsappHref(profile) {
  const base = profile?.socials?.whatsapp || "";
  if (!base) return "#";
  const msg = profile?.whatsapp_message;
  return msg ? `${base}?text=${encodeURIComponent(msg)}` : base;
}
