export interface ServiceItem {
  name: string;
  href: string;
}

export interface ServiceCategory {
  id: string;
  title: string;
  description: string;
  items: ServiceItem[];
  href: string;
}

export const serviceCategories: ServiceCategory[] = [
  {
    id: "remontti",
    title: "Katon remonttipalvelut",
    description:
      "Kattoremontit ja peltikatot ammattitaidolla. Erityisosaamistamme ovat perinteikkäät konesaumakatot.",
    href: "/kattoremontti",
    items: [
      { name: "Konesaumakatot", href: "/kattoremontti" },
      { name: "Kattoremontit", href: "/kattoremontti" },
      { name: "Kattopellit", href: "/kattoremontti" },
    ],
  },
  {
    id: "tuotteet",
    title: "Kattotuotteet ja sadevesijärjestelmät",
    description:
      "Rakennuspeltityöt ja sadevesijärjestelmät omalla verstaallamme Keravalla mittatilaustyönä.",
    href: "/katon-korjaus",
    items: [
      { name: "Peltisepän työt", href: "/katon-korjaus" },
      { name: "Vesikourut", href: "/katon-korjaus" },
      { name: "Kattoläpiviennit", href: "/katon-korjaus" },
      { name: "Kattoikkunat", href: "/katon-korjaus" },
      { name: "Aurinkopaneelit", href: "/katon-korjaus" },
    ],
  },
  {
    id: "turva",
    title: "Kattoturva",
    description:
      "Kattohuoltoon ja kattoturvaan liittyvät palvelut ammattilaiselta vuosikymmenten kokemuksella.",
    href: "/katon-korjaus",
    items: [
      { name: "Kattoturvatuotteet", href: "/katon-korjaus" },
      { name: "Tikkaat", href: "/katon-korjaus" },
      { name: "Kattosillat", href: "/katon-korjaus" },
      { name: "Lumiesteet", href: "/katon-korjaus" },
    ],
  },
  {
    id: "huolto",
    title: "Katon huoltopalvelut",
    description:
      "Säännöllinen kattohuolto pidentää katon käyttöikää ja ennakoi kalliit vauriot.",
    href: "/katon-korjaus",
    items: [
      { name: "Kattohuolto", href: "/katon-korjaus" },
      { name: "Kattopesut", href: "/katon-korjaus" },
      { name: "Katon maalaukset", href: "/katon-korjaus" },
      { name: "Lumenpudotukset", href: "/katon-korjaus" },
    ],
  },
  {
    id: "taloyhtio",
    title: "Taloyhtiöille",
    description:
      "Kattoremontit ja kattotyöt taloyhtiöille, kerrostaloille ja suuremmille kiinteistöille.",
    href: "/kattoremontti",
    items: [
      { name: "Taloyhtiöiden kattoremontit", href: "/kattoremontti" },
      { name: "Kerrostalojen kattoremontit", href: "/kattoremontti" },
    ],
  },
];
