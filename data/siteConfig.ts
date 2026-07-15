export const siteConfig = {
  name: "Uudenmaan Peltityö",
  legalName: "Uudenmaan Peltityö Oy",
  tagline: "Kattotöitä peltisepän ammattitaidolla jo vuodesta 1987",
  description:
    "Kattoremontit ja kattotyöt koko Uudellamaalla. Yli 35 vuoden kokemuksella toteutamme konesaumakatot, kattoremontit ja rakennuspeltityöt omalla verstaallamme Keravalla.",
  yTunnus: "0653282-5",
  contact: {
    phone: "09 294 0100",
    email: "info@kattosi.fi",
    address: "Jäspilänkatu 2, 04250 Kerava",
    workshopAddress: "Jäspilänkatu 4, 04250 Kerava",
    hours: "Ma–Pe 7:00–16:00",
  },
  serviceAreas: [
    "Helsinki",
    "Espoo",
    "Vantaa",
    "Kerava",
    "Järvenpää",
    "Tuusula",
    "Nurmijärvi",
    "Porvoo",
    "Hyvinkää",
    "Kirkkonummi",
  ],
  stats: {
    projects: "10 000+",
    experience: "35 vuotta",
    yearEstablished: "1987",
  },
  trustBadges: [
    "Keravan Vuoden Yrittäjä 2024",
    "Yli 35 vuoden kokemus",
    "Kotimainen perheyritys",
    "Oma peltisepänverstas Keravalla",
    "Maksuton arviokäynti",
    "Jopa 50 vuoden takuu",
  ],
  social: {
    facebook: "https://www.facebook.com/UudenmaanPeltityo/",
    instagram: "https://www.instagram.com/uudenmaanpeltityo_oy/",
    x: "https://x.com/uudenmaanpelti",
  },
  primaryCTA: {
    label: "Varaa maksuton arviokäynti",
    href: "/katon-kuntokartoitus",
  },
} as const;

export type SiteConfig = typeof siteConfig;
