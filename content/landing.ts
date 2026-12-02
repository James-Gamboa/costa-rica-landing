/** Typed copy and media data for the landing page (Spanish, voseo). */

export type Photo = {
  /** File name under /public/images. */
  file: string
  width: number
  height: number
  /** CSS object-position value used as the crop focus. */
  focus: string
  alt: string
}

export type NavLink = { label: string; href: string }

export type Destination = {
  title: string
  description: string
  href: string
  photo: Photo
}

export type Category = { title: string; description: string; href: string }

export type Pillar = {
  title: string
  description: string
  /** Background utility class from the design system. */
  tone: "bg-yellow-soft" | "bg-pink" | "bg-mint"
  photo: Photo
}

export type FooterColumn = { title: string; links: NavLink[] }

export const heroPhoto: Photo = {
  file: "hero-bahia-guanacaste-aerea.webp",
  width: 1760,
  height: 990,
  focus: "50% 50%",
  alt: "Bahía de aguas tranquilas vista desde la orilla al atardecer, con una colina boscosa a la izquierda y el sol bajo entre las nubes sobre el horizonte",
}

export const navLinks: NavLink[] = [
  { label: "Qué hacer", href: "#" },
  { label: "Explorar", href: "#" },
  { label: "A dónde ir", href: "#" },
  { label: "Planificá tu viaje", href: "#" },
]

export const destinations: Destination[] = [
  {
    title: "Guanacaste",
    description:
      "Playas de arena clara, bosque seco y atardeceres sobre el Pacífico.",
    href: "#",
    photo: {
      file: "destino-guanacaste-playa-atardecer.webp",
      width: 480,
      height: 360,
      focus: "72% 50%",
      alt: "Atardecer sobre el Pacífico en Guanacaste, enmarcado por las raíces colgantes de un árbol junto a la playa",
    },
  },
  {
    title: "Caribe",
    description:
      "Cultura afrocaribeña, parques costeros y pueblos de ritmo tranquilo.",
    href: "#",
    photo: {
      file: "destino-caribe-sendero-costero.webp",
      width: 480,
      height: 325,
      focus: "70% 50%",
      alt: "Playa del Caribe con oleaje suave, bordeada de palmeras y bosque tropical",
    },
  },
  {
    title: "Llanuras del Norte",
    description: "Volcanes, aguas termales y ríos para la aventura.",
    href: "#",
    photo: {
      file: "destino-llanuras-norte-volcan.webp",
      width: 480,
      height: 265,
      focus: "50% 50%",
      alt: "Volcán cónico sobre bosque tropical con nubes en el cielo, en las Llanuras del Norte",
    },
  },
  {
    title: "Pacífico Sur",
    description: "Selva que llega al mar y ballenas en temporada.",
    href: "#",
    photo: {
      file: "destino-pacifico-sur-selva-playa.webp",
      width: 560,
      height: 373,
      focus: "62% 50%",
      alt: "Selva que llega hasta una playa solitaria en el Pacífico Sur",
    },
  },
]

export const categories: Category[] = [
  {
    title: "De Lujo",
    description: "Descanso exclusivo y atención a cada detalle.",
    href: "#",
  },
  {
    title: "Amante de las aventuras",
    description: "Tirolesas, rápidos y senderos volcánicos.",
    href: "#",
  },
  {
    title: "Ritmo más lento",
    description: "Hamacas, café de altura y tardes largas.",
    href: "#",
  },
  {
    title: "Bienestar",
    description: "Yoga, aguas termales y tiempo en la naturaleza.",
    href: "#",
  },
  {
    title: "Romance",
    description: "Escapadas en pareja frente al mar o en la montaña.",
    href: "#",
  },
  {
    title: "Viajero en solitario",
    description: "Rutas fáciles de recorrer y gente que te recibe con calidez.",
    href: "#",
  },
]

export const experiencePhotos: Photo[] = [
  {
    file: "experiencia-lujo-piscina-palmeras.webp",
    width: 400,
    height: 533,
    focus: "50% 50%",
    alt: "Piscina con reposeras y sombrilla entre palmeras, con el mar al fondo en un día soleado",
  },
  {
    file: "experiencia-bienestar-yoga-bosque.webp",
    width: 400,
    height: 248,
    focus: "55% 50%",
    alt: "Grupo de personas en una clase de yoga al aire libre sobre el césped de un parque",
  },
  {
    file: "experiencia-bienestar-aguas-termales.webp",
    width: 400,
    height: 533,
    focus: "50% 50%",
    alt: "Aguas termales que bajan en terrazas de piedra entre la vegetación de la selva, con vapor y neblina",
  },
  {
    file: "experiencia-aventura-cascada-poza.webp",
    width: 400,
    height: 533,
    focus: "50% 50%",
    alt: "Cascada de varios saltos que cae entre la selva sobre una poza de agua turquesa",
  },
  {
    file: "experiencia-ritmo-lento-hamacas.webp",
    width: 640,
    height: 480,
    focus: "60% 50%",
    alt: "Persona descansando en una hamaca colgada frente al mar en una playa de arena",
  },
  {
    file: "experiencia-romance-pareja-mirador-valle.webp",
    width: 400,
    height: 533,
    focus: "50% 50%",
    alt: "Pareja de espaldas en un mirador, contemplando un valle cubierto de niebla",
  },
  {
    file: "experiencia-solitario-mochilera-bosque.webp",
    width: 400,
    height: 533,
    focus: "55% 60%",
    alt: "Viajera con mochila naranja y gorra tomando una foto con su celular en un bosque seco",
  },
  {
    file: "experiencia-aventura-rapel-cascada.webp",
    width: 400,
    height: 533,
    focus: "45% 30%",
    alt: "Persona con casco bajando en rapel por una cascada entre rocas cubiertas de musgo",
  },
  {
    file: "experiencia-aventura-surf-tablas.webp",
    width: 400,
    height: 533,
    focus: "40% 55%",
    alt: "Dos surfistas caminan con sus tablas por la orilla de una playa de piedras bordeada de palmeras",
  },
]

export const editorialPhoto: Photo = {
  file: "editorial-puente-colgante-monteverde.webp",
  width: 1120,
  height: 840,
  focus: "42% 50%",
  alt: "Puente colgante de metal que se pierde en la niebla del bosque nuboso de Monteverde",
}

/** Alternating lines of the decorative repeat band. */
export const repeatBandLines: string[] = [
  "bosque nuboso bosque nuboso",
  "nuboso bosque nuboso bosque",
  "bosque nuboso bosque nuboso",
  "nuboso bosque nuboso bosque",
  "bosque nuboso bosque nuboso",
  "nuboso bosque nuboso bosque",
]

export const pillars: Pillar[] = [
  {
    title: "Biodiversidad",
    description:
      "Una enorme variedad de especies en un territorio pequeño, a pocas horas de distancia entre sí.",
    tone: "bg-yellow-soft",
    photo: {
      file: "pilar-biodiversidad-rana-ojos-rojos.webp",
      width: 560,
      height: 420,
      focus: "48% 55%",
      alt: "Rana de ojos rojos sobre una hoja verde",
    },
  },
  {
    title: "Cultura",
    description:
      "Tradiciones, música y sabores con raíces indígenas, afrocaribeñas y españolas.",
    tone: "bg-pink",
    photo: {
      file: "pilar-cultura-baile-tradicional.webp",
      width: 560,
      height: 374,
      focus: "44% 50%",
      alt: "Bailarina con traje típico de falda blanca con volantes rojos y azules durante una presentación de baile tradicional",
    },
  },
  {
    title: "Sostenibilidad",
    description:
      "En Costa Rica, la sostenibilidad es una forma de vida, no un tema de temporada.",
    tone: "bg-mint",
    photo: {
      file: "pilar-sostenibilidad-energia-eolica.webp",
      width: 560,
      height: 372,
      focus: "50% 50%",
      alt: "Aerogeneradores sobre colinas verdes junto a un lago",
    },
  },
]

export const ctaPhoto: Photo = {
  file: "cta-viajera-acantilado-valle.webp",
  width: 1200,
  height: 900,
  focus: "40% 30%",
  alt: "Viajera con mochila sentada al borde de un mirador, de espaldas, frente a un valle extenso bajo el sol",
}

export const footerColumns: FooterColumn[] = [
  {
    title: "Planificá tu viaje",
    links: [
      { label: "Itinerarios", href: "#" },
      { label: "Alojamientos", href: "#" },
      { label: "Consejos de viaje", href: "#" },
      { label: "Cómo llegar", href: "#" },
    ],
  },
  {
    title: "Recursos de viaje",
    links: [
      { label: "Salud y seguridad", href: "#" },
      { label: "Requisitos de viaje y entrada", href: "#" },
      { label: "Números de teléfono", href: "#" },
    ],
  },
  {
    title: "Ayuda y comunidad",
    links: [
      { label: "Preguntas frecuentes", href: "#" },
      { label: "Turismo sostenible", href: "#" },
      { label: "Turismo accesible", href: "#" },
    ],
  },
  {
    title: "Más",
    links: [
      { label: "Prensa", href: "#" },
      { label: "Noticias", href: "#" },
      { label: "Galería multimedia", href: "#" },
      { label: "#VisitCostaRica", href: "#" },
    ],
  },
]

export const socialLinks = [
  { network: "instagram", label: "Instagram", href: "#" },
  { network: "facebook", label: "Facebook", href: "#" },
  { network: "youtube", label: "YouTube", href: "#" },
] as const

export const footerCredits = {
  copyright:
    "© 2026 Costa Rica · Ejercicio de diseño inspirado en visitcostarica.com",
  photos:
    "Fotografías: Wikimedia Commons, licencias CC · Federico Mata (CC BY 3.0), PoeXinia (CC0), Haakon S. Krohn (CC BY-SA 3.0), Rhododendrites (CC BY-SA 4.0), Alfarjores (CC BY 4.0), Bravodelnorte (CC BY-SA 4.0), Vuemobi Media (CC BY-SA 2.0), Joanne and Matt (CC BY 2.0), Beate Schröder-Wettwer (CC BY-SA 4.0), Unidancom (CC0), Carey James Balboa (dominio público), Simon King (CC BY-SA 4.0), Sbeebe (CC BY 2.0), Cephas (CC BY-SA 4.0). Unsplash (Licencia Unsplash) · Paul Bill, Kevin Calvo, Alexiz Mora, Sushanta Rokka, Outward Bound Costa Rica, Luis Desiro, The Anam, tatonomusic.",
}
