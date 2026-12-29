import type { FigureName } from "@/lib/figures/figures";

export type Locale = "es" | "en";

export type Entry = {
  name: string;
  tag: string;
  details: string[];
  url?: string;
};

export type Section = {
  title: string;
  entries: Entry[];
};

export type Profile = {
  htmlLang: string;
  path: string;
  title: string;
  description: string;
  intro: { start: string; trigger: string; end: string };
  about: string;
  figureNames: Record<FigureName, string>;
  sections: Section[];
  contactTitle: string;
  cityLabel: string;
  otherLocale: { label: string; path: string; lang: Locale };
};

const LONCHO_URL = "https://lonchorandazzo.com";
const MOBBE_URL = "https://mobbe.app";

export const profiles: Record<Locale, Profile> = {
  es: {
    htmlLang: "es-AR",
    path: "/",
    title: "Santiago Barletta · Frontend Engineer",
    description:
      "Frontend Engineer en La Plata, Argentina. Web y mobile con React, Next.js, React Native y TypeScript.",
    intro: {
      start: "Frontend Engineer. Me gusta construir cosas, probar ideas raras y ",
      trigger: "ver qué pasa",
      end: ".",
    },
    about:
      "+5 años construyendo productos digitales con React, Next.js, React Native y TypeScript. Autodidacta, con ganas de seguir aprendiendo y construyendo.",
    figureNames: {
      initials: "Los cubitos formaron las letras SB",
      mate: "Los cubitos formaron un mate",
      racket: "Los cubitos formaron una raqueta de pádel",
      dumbbell: "Los cubitos formaron una mancuerna",
      snitch: "Los cubitos formaron una snitch que se escapa",
      glasses: "Los cubitos formaron unos anteojos con un rayo",
    },
    sections: [
      {
        title: "Trabajo",
        entries: [
          {
            name: "PPI",
            tag: "2025 – hoy",
            details: [
              "Broker de inversiones. Trabajo tanto en su producto web como en el mobile.",
              "Rediseño de la home, carteras recomendadas, perfil del inversor, rediseño de Mercado, Colecciones y login con biometría, entre otras funcionalidades.",
              "También formé parte de la migración completa de la app mobile a React\u00a0Native\u00a0+\u00a0Expo\u00a0+\u00a0TypeScript.",
            ],
          },
          {
            name: "Puntospoint",
            tag: "2024 – 2025",
            details: [
              "Plataformas de fidelización y beneficios para empresas como Falabella, Cinemark y Tostao, y dashboards para que siguieran sus métricas comerciales.",
            ],
          },
          {
            name: "NTT DATA",
            tag: "2021 – 2024",
            details: [
              "Mi Movistar (B2B y B2C), como parte del equipo de facturación y pagos, en funcionalidades usadas por cientos de miles de usuarios.",
            ],
          },
        ],
      },
      {
        title: "Proyectos",
        entries: [
          {
            name: "Mobbe",
            tag: "Side project",
            url: MOBBE_URL,
            details: [
              "App de entrenamiento y nutrición que crea tu rutina con IA y ajusta tu plan según tu progreso, disponible en App Store y Google Play, en 174 países y 3 idiomas.",
              "Me encargué de construirla de punta a punta: diseño de producto, app móvil, backend y motor de IA, suscripciones, analítica, herramientas internas para gestionar la app y sus métricas, landing page y SEO, publicación en tiendas y adquisición (ASO y Apple Ads).",
              "Stack: React Native, Expo, Supabase, Next.js, RevenueCat y PostHog.",
            ],
          },
          {
            name: "Loncho Randazzo",
            tag: "Side project",
            url: LONCHO_URL,
            details: [
              "Tienda online de Loncho Randazzo, entrenador, con planes de entrenamiento y alimentación. Me encargué de construirla de punta a punta: diseño, web, venta de productos online, pagos nacionales e internacionales y panel interno para administrar la tienda y su contenido.",
              "La app mobile ya está creada. También me encargo de toda la distribución de la tienda: redes, anuncios, SEO y mails.",
              "Stack: Next.js, TypeScript, Tailwind CSS, Supabase, Mercado Pago, Whop, Cloudflare Workers, PostHog, React Native y Expo.",
            ],
          },
        ],
      },
    ],
    contactTitle: "Contacto",
    cityLabel: "en La Plata",
    otherLocale: { label: "English", path: "/en", lang: "en" },
  },
  en: {
    htmlLang: "en",
    path: "/en",
    title: "Santiago Barletta · Frontend Engineer",
    description:
      "Frontend Engineer in La Plata, Argentina. Web and mobile with React, Next.js, React Native and TypeScript.",
    intro: {
      start: "Frontend Engineer. I enjoy building things, trying weird ideas, and ",
      trigger: "seeing what happens",
      end: ".",
    },
    about:
      "5+ years building digital products with React, Next.js, React Native, and TypeScript. Self-taught, eager to keep learning and building.",
    figureNames: {
      initials: "The little cubes formed the letters SB",
      mate: "The little cubes formed a mate gourd",
      racket: "The little cubes formed a padel racket",
      dumbbell: "The little cubes formed a dumbbell",
      snitch: "The little cubes formed a snitch that gets away",
      glasses: "The little cubes formed glasses with a lightning bolt",
    },
    sections: [
      {
        title: "Work",
        entries: [
          {
            name: "PPI",
            tag: "2025 – now",
            details: [
              "Investment broker. I work on both its web and mobile products.",
              "Home redesign, recommended portfolios, investor profile, Market redesign, Collections, and biometric login, among other features.",
              "I was also part of the full migration of the mobile app to React\u00a0Native\u00a0+\u00a0Expo\u00a0+\u00a0TypeScript.",
            ],
          },
          {
            name: "Puntospoint",
            tag: "2024 – 2025",
            details: [
              "Loyalty and rewards platforms for companies like Falabella, Cinemark, and Tostao, plus dashboards for them to follow their business metrics.",
            ],
          },
          {
            name: "NTT DATA",
            tag: "2021 – 2024",
            details: [
              "Mi Movistar (B2B and B2C), as part of the billing and payments team, on features used by hundreds of thousands of users.",
            ],
          },
        ],
      },
      {
        title: "Projects",
        entries: [
          {
            name: "Mobbe",
            tag: "Side project",
            url: MOBBE_URL,
            details: [
              "Training and nutrition app that builds your routine with AI and adjusts your plan as you progress, available on the App Store and Google Play, in 174 countries and 3 languages.",
              "I built it end to end: product design, mobile app, backend and AI engine, subscriptions, analytics, internal tools to manage the app and its metrics, landing page and SEO, store releases, and acquisition (ASO and Apple Ads).",
              "Stack: React Native, Expo, Supabase, Next.js, RevenueCat, and PostHog.",
            ],
          },
          {
            name: "Loncho Randazzo",
            tag: "Side project",
            url: LONCHO_URL,
            details: [
              "Online store for Loncho Randazzo, a trainer, with training and nutrition plans. I built it end to end: design, website, online product sales, domestic and international payments, and the internal panel to manage the store and its content.",
              "The mobile app is already built. I also handle all of the store’s distribution: social media, ads, SEO and email.",
              "Stack: Next.js, TypeScript, Tailwind CSS, Supabase, Mercado Pago, Whop, Cloudflare Workers, PostHog, React Native and Expo.",
            ],
          },
        ],
      },
    ],
    contactTitle: "Contact",
    cityLabel: "in La Plata",
    otherLocale: { label: "Español", path: "/", lang: "es" },
  },
};
