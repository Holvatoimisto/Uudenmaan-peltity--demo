import { Award, Factory, Users } from "lucide-react";
import { HeroSection } from "@/components/HeroSection";
import { SectionHeader } from "@/components/SectionHeader";
import { TeamMemberCard } from "@/components/TeamMemberCard";
import { CTASection } from "@/components/CTASection";
import { teamMembers } from "@/data/team";
import { siteConfig } from "@/data/siteConfig";

const values = [
  {
    icon: Award,
    title: "Laatu",
    description:
      "Teemme jokaisen työn kuin se olisi oma kattonamme. Käytämme alan parhaita kotimaisia tuotteita ja valmistamme peltituotteet omalla verstaallamme.",
  },
  {
    icon: Users,
    title: "Luotettavuus",
    description:
      "Yli 35 vuoden kokemus ja yli 10 000 toteutettua kattoa puhuvat puolestaan. Olemme paikallinen perheyritys, johon voit luottaa.",
  },
  {
    icon: Factory,
    title: "Osaaminen",
    description:
      "Olemme erikoistuneet konesaumakattoihin ja vaativiin peltisepän töihin. Oma verstas takaa, että hallitsemme koko tuotantoketjun.",
  },
];

const partners = [
  "Honkarakenne Oyj",
  "Lehto Rakennus Oy",
  "NCC Suomi Oy",
  "SRV Rakennus Oy",
  "Senaatti-kiinteistöt",
  "A-luottoisännöinti Oy",
  "Talohallinta Oy",
  "TA-Yhtymä",
];

export function YrityksestaPage() {
  return (
    <main>
      <HeroSection
        title="Yli 35 vuoden kokemus kattopeltitöistä"
        subtitle="Yrityksestä"
        description="Uudenmaan Peltityö on kattoremontteihin erikoistunut peltisepänliike ja peltikattojen asiantuntija. Olemme palvelleet asiakkaitamme vuodesta 1987."
        compact
      />

      {/* Story */}
      <section className="bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
          <div className="grid lg:grid-cols-2 gap-10 items-center">
            <div>
              <p className="text-sm font-semibold uppercase tracking-widest text-stone-500 mb-3">
                Tarinamme
              </p>
              <h2 className="text-3xl sm:text-4xl font-bold text-stone-900 tracking-tight mb-6">
                Perheyritys Keravalta
              </h2>
              <div className="space-y-4 text-stone-600 leading-relaxed">
                <p>
                  Uudenmaan Peltityö on kattoremontteihin erikoistunut peltisepänliike
                  ja peltikattojen asiantuntija. Toteutamme kattotöitä ja
                  rakennuspeltityksiä omakotitaloasukkaille, taloyhtiöille,
                  rakennusyrityksille, kunnille ja muille kiinteistönomistajille.
                </p>
                <p>
                  Meillä on erittäin pitkä kokemus kattopeltitöistä, ja olemme
                  palvelleet asiakkaitamme jo vuodesta 1987. Olemme tähän mennessä
                  toteuttaneet erilaisia pelti- ja kattotöitä luotettavasti jo yli
                  10 000:lle asiakkaalle.
                </p>
                <p>
                  Toteutamme kokonaisvaltaisesti kaikki tarvittavat katto- ja
                  rakennuspeltityöt saneeraajille ja uudiskohteille
                  mittatilaustyönä katon ja piipun pellityksistä ikkunapelteihin
                  saakka. Erityisosaamistamme ovat perinteikkäät aidot saumapeltikatot
                  eli konesaumakatot.
                </p>
                <p>
                  Vuonna 2024 meidät valittiin Keravan Vuoden Yrittäjäksi. Tämä
                  tunnustus myönnettiin pitkäjänteisestä työstä ja sitoutumisesta
                  laadukkaaseen palveluun sekä paikallisen yrittäjyyden edistämiseen.
                </p>
              </div>
            </div>
            <div className="aspect-[4/3] rounded-xl overflow-hidden bg-stone-100">
              <img
                src="/images/about-company.jpg"
                alt="Uudenmaan Peltityön tiimi"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="bg-stone-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
          <SectionHeader title="Arvomme" subtitle="Mikä ohjaa toimintaamme" />
          <div className="mt-10 lg:mt-12 grid grid-cols-1 sm:grid-cols-3 gap-6">
            {values.map((value) => (
              <div
                key={value.title}
                className="bg-white rounded-xl border border-stone-200 p-6 lg:p-8 text-center"
              >
                <div className="w-14 h-14 rounded-xl bg-stone-100 flex items-center justify-center mx-auto mb-4">
                  <value.icon className="w-7 h-7 text-red-800" />
                </div>
                <h3 className="text-xl font-semibold text-stone-900 mb-3">
                  {value.title}
                </h3>
                <p className="text-sm text-stone-600 leading-relaxed">
                  {value.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Workshop */}
      <section className="bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
          <div className="grid lg:grid-cols-2 gap-10 items-center">
            <div className="order-2 lg:order-1 aspect-[4/3] rounded-xl overflow-hidden bg-stone-100">
              <img
                src="/images/about-local.jpg"
                alt="Uudenmaan Peltityön verstas Keravalla"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="order-1 lg:order-2">
              <p className="text-sm font-semibold uppercase tracking-widest text-stone-500 mb-3">
                Oma verstas
              </p>
              <h2 className="text-3xl sm:text-4xl font-bold text-stone-900 tracking-tight mb-6">
                Peltisepänverstas Keravalla
              </h2>
              <div className="space-y-4 text-stone-600 leading-relaxed">
                <p>
                  Valmistamme useimmat kattopeltituotteemme omalla verstaallamme
                  Keravalla. Tämä mahdollistaa laadunvalvonnan jokaisessa
                  tuotantovaiheessa ja antaa meille joustavuuden reagoida
                  asiakkaiden tarpeisiin nopeasti.
                </p>
                <p>
                  Verstaaltamme valmistuvat katon ja piipun pellitykset,
                  ikkunapellit, vesikourut, rännit ja muut räätälöidyt
                  peltituotteet. Kaikki tuotteet valmistetaan mittatilaustyönä
                  kohteen tarkkojen mittojen mukaan.
                </p>
              </div>
              <div className="mt-6">
                <h3 className="text-sm font-semibold text-stone-900 mb-3">
                  Palvelualueet:
                </h3>
                <div className="flex flex-wrap gap-2">
                  {siteConfig.serviceAreas.map((area) => (
                    <span
                      key={area}
                      className="px-3 py-1.5 bg-stone-100 border border-stone-200 rounded-full text-sm text-stone-600"
                    >
                      {area}
                    </span>
                  ))}
                  <span className="px-3 py-1.5 bg-stone-100 border border-stone-200 rounded-full text-sm text-stone-600">
                    Muu Uusimaa
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Partners */}
      <section className="bg-stone-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
          <SectionHeader
            title="Yhteistyökumppaneitamme"
            subtitle="Luotettavia kumppanuuksia"
            description="Palvelemme pitkäaikaisesti kiinteistöalan ja rakennusalan ammattilaisia."
          />
          <div className="mt-10 flex flex-wrap justify-center gap-3">
            {partners.map((partner) => (
              <span
                key={partner}
                className="px-5 py-3 bg-white border border-stone-200 rounded-lg text-sm font-medium text-stone-700"
              >
                {partner}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
          <SectionHeader
            title="Tiimimme"
            subtitle="Vastuuhenkilöt"
            description="Tutustu tiimiimme. Ota yhteyttä suoraan oikeaan henkilöön."
          />
          <div className="mt-10 lg:mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {teamMembers.map((member) => (
              <TeamMemberCard key={member.id} member={member} />
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <CTASection
        title="Haluatko keskustella kattosi tilanteesta?"
        description="Ota yhteyttä tiimiimme. Autamme mielellämme arvioimaan katon kunnon ja suosittelemaan oikeat toimenpiteet."
        buttonLabel="Ota yhteyttä"
        buttonHref="/yhteys"
        light
      />
    </main>
  );
}
