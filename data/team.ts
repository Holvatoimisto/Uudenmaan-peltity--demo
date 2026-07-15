export interface TeamMember {
  id: string;
  name: string;
  role: string;
  description: string;
  image: string;
  phone: string;
  email: string;
}

export const teamMembers: TeamMember[] = [
  {
    id: "1",
    name: "Ari Puumala",
    role: "Toimitusjohtaja",
    description:
      "Ari on Uudenmaan Peltityön toimitusjohtaja ja perheyrityksen vetäjä. Hänellä on pitkä kokemus kattopeltitöistä ja yrityksen johtamisesta.",
    image: "/images/team-ari.jpg",
    phone: "040 040 1882",
    email: "ari.puumala@kattosi.fi",
  },
  {
    id: "2",
    name: "Janne Puumala",
    role: "Myyntipäällikkö",
    description:
      "Janne vastaa myynnistä ja asiakassuhteista. Hän auttaa asiakkaita löytämään oikean ratkaisun kattotarpeisiin.",
    image: "/images/team-janne.jpg",
    phone: "040 045 3959",
    email: "janne.puumala@kattosi.fi",
  },
  {
    id: "3",
    name: "Jani Saario",
    role: "Projektilaskenta & myynti",
    description:
      "Jani hoitaa projektilaskentaa ja myyntiä. Hän laatii tarkat tarjoukset ja suunnitelmat kattoremonteista.",
    image: "/images/team-jani.jpg",
    phone: "040 020 2794",
    email: "jani.saario@kattosi.fi",
  },
  {
    id: "4",
    name: "Vili Puumala",
    role: "Kehitys & myynti -vastaava",
    description:
      "Vili vastaa kehityksestä ja myynnistä. Hänen tehtävänsä on kehittää yrityksen toimintaa ja palvella asiakkaita.",
    image: "/images/team-vili.jpg",
    phone: "040 083 3532",
    email: "vili.puumala@kattosi.fi",
  },
];

export const additionalContacts = [
  {
    name: "Sami Salonen",
    role: "Myynti",
    phone: "040 041 8206",
    email: "sami.salonen@kattosi.fi",
  },
];
