export interface NavItem {
  label: string;
  href: string;
  children?: { label: string; href: string; description?: string }[];
}

export const navigation: NavItem[] = [
  { label: "Etusivu", href: "/" },
  {
    label: "Palvelut",
    href: "/kattoremontti",
    children: [
      {
        label: "Kattoremontti",
        href: "/kattoremontti",
        description: "Kokonaisvaltainen kattoremontti suunnittelusta loppusiivoukseen",
      },
      {
        label: "Katon korjaus ja huolto",
        href: "/katon-korjaus",
        description: "Katon korjaukset, huolto ja kattoturvaratkaisut",
      },
      {
        label: "Katon arviokäynti",
        href: "/katon-kuntokartoitus",
        description: "Varaa maksuton arviokäynti katon kunnon arviointiin",
      },
    ],
  },
  { label: "Toteutukset", href: "/toteutukset" },
  { label: "Yrityksestä", href: "/yrityksesta" },
  { label: "Rahoitus", href: "/rahoitus" },
  { label: "Oppaat", href: "/oppaat" },
  { label: "Yhteys", href: "/yhteys" },
];
