export interface Project {
  id: string;
  title: string;
  location: string;
  type: string;
  roofType: string;
  workType: "Kattoremontti" | "Katon korjaus" | "Konesaumakatto" | "Peltityö" | "Kattoturva";
  description: string;
  image: string;
  year: string;
  testimonial?: string;
  customerName?: string;
}

export const projects: Project[] = [
  {
    id: "1",
    title: "Kattoremontti ennen ja jälkeen",
    location: "Espoo",
    type: "Omakotitalo",
    roofType: "Konesaumakatto",
    workType: "Konesaumakatto",
    description:
      "Täydellinen kattoremontti, jossa vanha katto uusittiin modernilla konesaumakatolla. Asiakas oli erityisen tyytyväinen peltisepän ammattitaitoon ja asenteen.",
    image: "/images/project-1.jpg",
    year: "2024",
    testimonial:
      "Aivan fantastinen peltiseppä teillä. Vanha vino piippu vähän asetti haasteita, mutta ammattimies hanskasi nuokin hienosti. Kerrankin saa maksaa laskun hyvillä mielin.",
  },
  {
    id: "2",
    title: "Mansardikatto Pornaisissa",
    location: "Pornainen",
    type: "Omakotitalo",
    roofType: "Peltikatto",
    workType: "Kattoremontti",
    description:
      "Haastava mansardikatto toteutettiin pitkän linjan peltisepän ammattitaidolla. Peltien mitoitus onnistui täydellisesti ja asentaminen oli mutkatonta.",
    image: "/images/project-2.jpg",
    year: "2024",
    testimonial:
      "Peltien mitoitus onnistui täydellisesti ja asentaminen oli varsin mutkatonta. Oli mukava huomata, että katon pinta ja alalista rakentuivat suoraan yhteen.",
    customerName: "Jussi-Pekka Kokkonen",
  },
  {
    id: "3",
    title: "Kattoturvatuotteiden päivitys",
    location: "Porvoo",
    type: "Omakotitalo",
    roofType: "Peltikatto",
    workType: "Kattoturva",
    description:
      "Kohteen kattoturvatuotteet päivitettiin nykyaikaisiksi ja turvallisiksi. Asiakas kehui erityisesti reaktionopeutta ja siistiä työnjälkeä.",
    image: "/images/project-3.jpg",
    year: "2024",
    testimonial:
      "Uudenmaan Peltityön reaktionopeus ongelmaani oli todella hyvä. Tarjous tuli välittömästi, oli selkeä ja eritelty. Työ tultiin tekemään aiemmin kuin olivat arvioineet.",
    customerName: "Jukka Heikkilä",
  },
  {
    id: "4",
    title: "Kattoremontti kovista pakkasista huolimatta",
    location: "Hyvinkää",
    type: "Omakotitalo",
    roofType: "Peltikatto",
    workType: "Kattoremontti",
    description:
      "Kattoremontti ystävän suosituksen perusteella. Remontti valmistui aikataulussa kovista pakkasista huolimatta. Asiakas suositteli varmasti eteenpäin.",
    image: "/images/project-4.jpg",
    year: "2023",
    testimonial:
      "Suuret kiitokset remontin tekijöille, olemme todella tyytyväisiä! Homma toimi ja remontti valmistui aikataulussa kovista pakkasista huolimatta. Suosittelemme varmasti teitä kaikille!",
  },
  {
    id: "5",
    title: "Katon korjaus paikalliselle legendalle",
    location: "Uusimaa",
    type: "Omakotitalo",
    roofType: "Peltikatto",
    workType: "Katon korjaus",
    description:
      "Katolla ajan myötä ilmenneet ongelmat korjattiin ripeästi ja mutkattomasti. Asiakas arvosti yrityksen pitkää kokemusta ja paikallisuutta.",
    image: "/images/project-5.jpg",
    year: "2024",
    testimonial:
      "Omakotitalomme katolla ajan myötä ilmenneet ongelmat korjattiin ripeästi ja mutkattomasti. Pyrin aina tukemaan paikallisia ja pienempiä yrityksiä. Vaikuttavan pitkä kokemus vastasi odotuksiini.",
    customerName: "Hanno Möttölä",
  },
  {
    id: "6",
    title: "Ränniremontti",
    location: "Uusimaa",
    type: "Omakotitalo",
    roofType: "Peltikatto",
    workType: "Peltityö",
    description:
      "Rännien uusiminen toteutettiin ystävän suosituksen perusteella. Työn jälki oli erinomaista ja talon julkisivut saivat ripeän kasvojenkohotoksen.",
    image: "/images/project-6.jpg",
    year: "2024",
    testimonial:
      "Työn jälki on erinomaista ja talon julkisivut saivat ripeän kasvojenkohotoksen. Olen saamaani palveluun erityisen tyytyväinen. Suosittelen lämpimästi!",
    customerName: "Eija Vilpas",
  },
];

export const projectFilters = [
  "Kaikki",
  "Kattoremontit",
  "Konesaumakatot",
  "Kattoturva",
  "Peltityöt",
] as const;
