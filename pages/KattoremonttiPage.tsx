import { CheckCircle } from "lucide-react";
import { HeroSection } from "@/components/HeroSection";
import { SectionHeader } from "@/components/SectionHeader";
import { ProcessSteps } from "@/components/ProcessSteps";
import { FAQSection } from "@/components/FAQSection";
import { CTASection } from "@/components/CTASection";
import { processSteps } from "@/data/services";
import { faqItems } from "@/data/faq";

const differentiators = [
  {
    title: "Yli 35 vuoden kokemus",
    text: "Olemme yksi PK-seudun vanhimmista peltisepänliikkeistä. Tämä näkyy työn laadussa, suunnittelun tarkkuudessa ja asennuksen varmuudessa.",
  },
  {
    title: "Oma peltisepänverstas Keravalla",
    text: "Valmistamme useimmat kattopeltituotteemme omalla verstaallamme. Tämä takaa laadunvalvonnan, joustavuuden ja nopeat toimitusajat.",
  },
  {
    title: "Avaimet käteen -palvelu",
    text: "Hoidamme koko remontin suunnittelusta asennukseen ja loppusiivoukseen. Sinun ei tarvitse koordinoida useaa urakoitsijaa.",
  },
  {
    title: "Kotimaiset laatutuotteet",
    text: "Käytämme Ruukin kotimaisia teräspeltikattoja, jotka kantavat Avainlippu-merkkiä ja jopa 50 vuoden teknistä takuuta.",
  },
  {
    title: "Kaikenkokoiset kohteet",
    text: "Remontoimme kaikenlaisia kohteita: omakotitaloista kerrostaloihin ja teollisuuskiinteistöihin. Jokainen remontti räätälöidään yksilöllisesti.",
  },
  {
    title: "Rahoitusmahdollisuus",
    text: "Tarjoamme OP:n rahoituspalvelun kautta mahdollisuuden maksaa kattoremontti osamaksulla. Ensimmäinen kuukausi on korotonta.",
  },
];

export function KattoremonttiPage() {
  return (
    <main>
      <HeroSection
        title="Kattoremontti kohteelle kuin kohteelle"
        subtitle="Kattoremontti"
        description="Toteutamme kattoremontit yli 35 vuoden kokemuksella ja alan laadukkaimmilla tuotteilla. Remontoimme kaikenlaisia kohteita omakotitaloista kerrostaloihin ja teollisuuskiinteistöihin."
        primaryCTA={{ label: "Varaa arviokäynti", href: "/katon-kuntokartoitus" }}
        compact
      />

      {/* What does good roof renovation mean */}
      <section className="bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
          <div className="grid lg:grid-cols-2 gap-10 items-start">
            <div>
              <p className="text-sm font-semibold uppercase tracking-widest text-stone-500 mb-3">
                Kattoremontti
              </p>
              <h2 className="text-3xl sm:text-4xl font-bold text-stone-900 tracking-tight mb-6">
                Kokonaisvaltainen kattoremontti Avaimet käteen -palveluna
              </h2>
              <div className="prose prose-stone">
                <p className="text-stone-600 leading-relaxed mb-4">
                  Uudenmaan Peltityö toteuttaa kaikenlaiset kattoremontit yli 35 vuoden
                  kokemuksella ja alan parhailla tuotteilla. Kattoremontit Uudenmaan
                  alueella ovat ydinosaamisemme. Toimimme koko Uudellamaalla Helsingistä
                  Keravalle, Espoosta Järvenpäähän.
                </p>
                <p className="text-stone-600 leading-relaxed mb-4">
                  Remontoimiemme kohteiden kokoluokat vaihtelevat yksittäisistä pien- ja
                  asuinrakennuksista suurempiin rivi- ja kerrostalokohteisiin sekä liike-
                  ja teollisuuskiinteistöihin.
                </p>
                <p className="text-stone-600 leading-relaxed">
                  Jokainen kattoremontti räätälöidään yksilöllisesti kohteen tarpeiden
                  mukaan. Meiltä saat alan parhaat laatutuotteet joko tarviketoimitettuna
                  tai Avaimet käteen -palveluna valmiiksi asennettuna.
                </p>
              </div>
            </div>
            <div className="aspect-[4/3] rounded-xl overflow-hidden bg-stone-100">
              <img
                src="/images/service-kattoremontti.jpg"
                alt="Kattoremontti"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Process */}
      <ProcessSteps
        steps={processSteps}
        title="Kattoremontin vaiheet"
        subtitle="Näin remontti etenee"
      />

      {/* Differentiators */}
      <section className="bg-stone-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
          <SectionHeader
            title="Näin erotumme"
            subtitle="Miksi valita Uudenmaan Peltityö kattoremonttiin?"
            description="Kattoremontti on suuri päätös. Tässä miten varmistamme, että saat parhaan mahdollisen lopputuloksen."
          />
          <div className="mt-10 lg:mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {differentiators.map((item) => (
              <div
                key={item.title}
                className="bg-white rounded-xl border border-stone-200 p-6"
              >
                <CheckCircle className="w-6 h-6 text-red-700 mb-3" />
                <h3 className="text-lg font-semibold text-stone-900 mb-2">
                  {item.title}
                </h3>
                <p className="text-sm text-stone-600 leading-relaxed">
                  {item.text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Roof types */}
      <section className="bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
          <SectionHeader
            title="Kattomateriaalit"
            subtitle="Valitse kohteeseen sopiva katto"
          />
          <div className="mt-10 lg:mt-12 grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div className="bg-stone-50 rounded-xl overflow-hidden">
              <div className="aspect-[16/10] bg-stone-200">
                <img
                  src="/images/service-konesaumakatto.jpg"
                  alt="Konesaumakatto"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-6">
                <h3 className="text-xl font-semibold text-stone-900 mb-3">
                  Konesaumakatto
                </h3>
                <p className="text-sm text-stone-600 leading-relaxed mb-4">
                  Aidoin ja laadukkain peltikatto. 100 % vesitiivis, kestää jopa
                  100 vuotta. Sopii myös loiville katoille. Konesaumakatto on
                  peltisepän valinta.
                </p>
                <ul className="space-y-2">
                  {[
                    "100 % vesitiiveys",
                    "Kestää jopa 100 vuotta",
                    "Sopii loiville katoille",
                    "Vaatii peltisepän ammattitaidon",
                  ].map((f) => (
                    <li
                      key={f}
                      className="flex items-center gap-2 text-sm text-stone-600"
                    >
                      <CheckCircle className="w-4 h-4 text-red-700 flex-shrink-0" />
                      {f}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
            <div className="bg-stone-50 rounded-xl overflow-hidden">
              <div className="aspect-[16/10] bg-stone-200">
                <img
                  src="/images/service-peltiseppa.jpg"
                  alt="Teräspeltikatto"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-6">
                <h3 className="text-xl font-semibold text-stone-900 mb-3">
                  Teräspeltikatto
                </h3>
                <p className="text-sm text-stone-600 leading-relaxed mb-4">
                  Kotimainen Ruukin teräspeltikatto jopa 50 vuoden teknisellä
                  takuulla. Kustannustehokas ja kestävä valinta, joka sopii
                  useimpiin kohteisiin.
                </p>
                <ul className="space-y-2">
                  {[
                    "Jopa 50 vuoden takuu",
                    "Kotimainen Avainlippu-tuote",
                    "Kustannustehokas",
                    "Monia värivaihtoehtoja",
                  ].map((f) => (
                    <li
                      key={f}
                      className="flex items-center gap-2 text-sm text-stone-600"
                    >
                      <CheckCircle className="w-4 h-4 text-red-700 flex-shrink-0" />
                      {f}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <FAQSection
        items={faqItems.filter((f) =>
          ["Kattoremontti", "Hinta", "Takuu"].includes(f.category)
        )}
        title="Kysymyksiä kattoremontista?"
        subtitle="Vastauksia yleisimpiin kysymyksiin"
      />

      {/* Final CTA */}
      <CTASection
        title="Onko kattoremontin aika?"
        description="Pyydä maksuton arviokäynti, niin selvitämme katon kunnon ja annamme tarjouksen."
        buttonLabel="Varaa maksuton arviokäynti"
        light
      />
    </main>
  );
}
