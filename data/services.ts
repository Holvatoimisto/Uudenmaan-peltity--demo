export interface Service {
  id: string;
  title: string;
  shortDescription: string;
  description: string;
  image: string;
  icon: string;
  href: string;
  features: string[];
}

export const services: Service[] = [
  {
    id: "konesaumakatto",
    title: "Konesaumakatto",
    shortDescription:
      "Aidot ja täysin vesitiiviit konesaumakatot kokeneen kattopeltisepän ammattitaidolla. Pitkäikäisin kattoratkaisu, joka kestää isältä pojalle.",
    description:
      "Konesaumakatto on peltisepän valinta talon vesikatteeksi. Perinteikkäänä peltisepänliikkeenä toteutamme konesaumakatot jo yli 30 vuoden kokemuksella. Aito konesaumakatto on kaikkein laadukkain ja pitkäikäisin kattoratkaisu, joka kestää oikeaoppisesti huollettuna isältä pojalle.",
    image: "/images/service-konesaumakatto.jpg",
    icon: "Layers",
    href: "/kattoremontti",
    features: [
      "100 % vesitiiveys – ei ruuvin reikiä peltikatteissa",
      "Sopii myös erittäin loiville katoille",
      "Kestää oikeaoppisesti huollettuna jopa 100 vuotta",
      "Asennettu yli 30 vuoden kokemuksella",
      "Kotimainen laatu omalta verstaalta",
    ],
  },
  {
    id: "kattoremontti",
    title: "Kattoremontti",
    shortDescription:
      "Kattoremontit kohteelle kuin kohteelle Avaimet käteen -palveluna. Suunnittelusta loppusiivoukseen yli 35 vuoden kokemuksella.",
    description:
      "Toteutamme kaikenlaiset kattoremontit yli 35 vuoden kokemuksella ja alan parhailla tuotteilla. Remontoimiemme kohteiden kokoluokat vaihtelevat yksittäisistä pien- ja asuinrakennuksista suurempiin rivi- ja kerrostalokohteisiin sekä liike- ja teollisuuskiinteistöihin.",
    image: "/images/service-kattoremontti.jpg",
    icon: "Home",
    href: "/kattoremontti",
    features: [
      "Kattoremontit omakotitaloista kerrostaloihin",
      "Avaimet käteen -palvelu",
      "Kotimaiset teräspeltikatot jopa 50 vuoden takuulla",
      "Räätälöity yksilöllisesti kohteen tarpeiden mukaan",
      "Koko Uudenmaan alueella",
    ],
  },
  {
    id: "peltisepan-tyot",
    title: "Peltisepän työt",
    shortDescription:
      "Kohteelle räätälöidyt rakennuspeltityöt yli 35 vuoden kokemuksella. Valmistamme tuotteet omalla verstaallamme Keravalla.",
    description:
      "Olemme yksi PK-seudun vanhimmista peltiseppäliikkeistä. Toteutamme kaikki peltityöt ikkunapelleistä ja metallilistoista julkisivupellityksiin. Kanttauspalvelumme kautta saat tilattua tuotteet kohteellesi vaivattomasti ja ripeällä aikataululla.",
    image: "/images/service-peltiseppa.jpg",
    icon: "Wrench",
    href: "/katon-korjaus",
    features: [
      "Ikkunapellit ja metallilistat",
      "Julkisivupellitykset",
      "Katon ja piipun pellitykset",
      "Valmistus omalla verstaalla Keravalla",
      "Toimitus ja asennus koko Uudellamaalla",
    ],
  },
  {
    id: "sadevesijarjestelmat",
    title: "Sadevesijärjestelmät",
    shortDescription:
      "Vesikourut ja sadevesijärjestelmät asennuspalvelulla tai tarviketoimitettuna. Laadukkaat kotimaiset tuotteet.",
    description:
      "Toimitamme ja asennamme laadukkaat sadevesijärjestelmät kattoremontin yhteydessä tai erikseen. Käytämme kotimaisia, kestäviä tuotteita, jotka kestävät Suomen vaihtelevat sääolosuhteet.",
    image: "/images/service-sadevesi.jpg",
    icon: "Droplets",
    href: "/katon-korjaus",
    features: [
      "Vesikourujen asennus ja uusiminen",
      "Syöksytorvet ja liittimet",
      "Tarviketoimitus tai asennuspalvelu",
      "Kotimaiset laatutuotteet",
    ],
  },
  {
    id: "kattoturva",
    title: "Kattoturva ja huolto",
    shortDescription:
      "Kattohuolto, kattoturvatuotteet ja kunnossapito ammattilaiselta. Tikat, sillat, lumiesteet ja kattohuoltoa vuosikymmenten kokemuksella.",
    description:
      "Tarjoamme kattavasti kattohuoltoon ja kattoturvaan liittyvät palvelut. Asennamme kattotikkaat, huoltosillat, lumiesteet ja muut turvatuotteet. Huoltopalveluihimme kuuluvat katon pesu, maalaus ja lumityöt.",
    image: "/images/service-kattoturva.jpg",
    icon: "Shield",
    href: "/katon-korjaus",
    features: [
      "Kattotikkaat ja huoltosillat",
      "Lumiesteiden asennus",
      "Katon pesu ja puhdistus",
      "Katon maalaus ja pinnoitus",
      "Lumenpudotus ja talvihuolto",
    ],
  },
];

export const processSteps = [
  {
    number: "01",
    title: "Yhteydenotto / arviokäynti",
    description:
      "Ota yhteyttä puhelimitse tai lomakkeella. Sovimme maksuttoman arviokäynnin kohteeseesi.",
  },
  {
    number: "02",
    title: "Katon arviointi",
    description:
      "Asiantuntijamme arvioi katon kunnon, tarpeet ja toiveet paikan päällä. Saat suosituksen ja arvion.",
  },
  {
    number: "03",
    title: "Suunnitelma ja tarjous",
    description:
      "Laadimme yksityiskohtaisen suunnitelman ja kirjallisen tarjouksen. Tarvittaessa autamme rahoituksessa.",
  },
  {
    number: "04",
    title: "Toteutus",
    description:
      "Toteutamme työn sovitun suunnitelman mukaisesti laadusta tinkimättä. Pidämme sinut ajan tasalla.",
  },
  {
    number: "05",
    title: "Valmis katto",
    description:
      "Tarkastamme työn yhdessä ja varmistamme, että lopputulos on sovitun mukainen. Takuu astuu voimaan.",
  },
];
