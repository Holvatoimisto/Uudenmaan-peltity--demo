export interface Article {
  id: string;
  title: string;
  excerpt: string;
  category: string;
  readTime: string;
  image: string;
  slug: string;
}

export const articles: Article[] = [
  {
    id: "1",
    title: "Mitä kattoremontti maksaa?",
    excerpt:
      "Kattoremontin hinta riippuu katon koosta, muodosta ja valituista materiaaleista. Kerromme, mitä hinta koostuu ja miten saat tarkan tarjouksen.",
    category: "Kattoremontti",
    readTime: "5 min",
    image: "/images/article-1.jpg",
    slug: "kattoremontin-hinta",
  },
  {
    id: "2",
    title: "Mikä on konesaumakatto ja miksi valita se?",
    excerpt:
      "Konesaumakatto on peltisepän valinta talon vesikatteeksi. Se on 100 % vesitiivis ja kestää jopa 100 vuotta. Lue, miksi se on pitkäikäisin kattoratkaisu.",
    category: "Konesaumakatto",
    readTime: "6 min",
    image: "/images/article-2.jpg",
    slug: "konesaumakatto",
  },
  {
    id: "3",
    title: "Peltikatto vai konesaumakatto – mitä eroa niillä on?",
    excerpt:
      "Peltikatto ja konesaumakatto ovat molemmat kestäviä valintoja, mutta niillä on merkittäviä eroja. Vertailemme materiaaleja käyttöiän, hinnan ja ominaisuuksien näkökulmasta.",
    category: "Materiaalit",
    readTime: "7 min",
    image: "/images/article-3.jpg",
    slug: "peltikatto-vai-konesaumakatto",
  },
  {
    id: "4",
    title: "Mistä tietää, että kattoremontti on ajankohtainen?",
    excerpt:
      "Katon ikä, ulkoiset merkit ja säännöllinen tarkastus auttavat arvioimaan, onko kattoremontin aika. Tässä oppaassa käymme läpi keskeiset merkit.",
    category: "Kattoremontti",
    readTime: "5 min",
    image: "/images/article-4.jpg",
    slug: "kattoremontti-ajankohtainen",
  },
  {
    id: "5",
    title: "5 merkkiä katon mahdollisesta vuotoriskistä",
    excerpt:
      "Tummat läikät katossa, maalin kupliminen ja eristeen kostuminen voivat olla merkkejä katon vuotoriskistä. Opit tunnistamaan varoitusmerkit ajoissa.",
    category: "Katon kunto",
    readTime: "4 min",
    image: "/images/article-5.jpg",
    slug: "katon-vuotoriski-merkit",
  },
  {
    id: "6",
    title: "Mitä kattoremontin aikana tapahtuu?",
    excerpt:
      "Kattoremontti etenee suunnitellussa järjestyksessä. Kerromme vaihe vaiheelta, mitä remontin aikana tapahtuu ja miten kotisi suojataan työn aikana.",
    category: "Kattoremontti",
    readTime: "6 min",
    image: "/images/article-6.jpg",
    slug: "kattoremontin-vaiheet",
  },
];
