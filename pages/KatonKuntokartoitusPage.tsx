import { CheckCircle, ClipboardCheck, Search, FileText, MessageSquare } from "lucide-react";
import { HeroSection } from "@/components/HeroSection";
import { SectionHeader } from "@/components/SectionHeader";
import { ContactForm } from "@/components/ContactForm";
import { FAQSection } from "@/components/FAQSection";
import { CTASection } from "@/components/CTASection";
import { faqItems } from "@/data/faq";

const factors = [
  {
    icon: Search,
    title: "Katon ikä",
    description:
      "Katon käyttöikä riippuu materiaalista. Teräspeltikatto kestää jopa 50 vuotta, konesaumakatto jopa 100 vuotta. Säännöllinen tarkastus on tärkeää iästä riippumatta.",
  },
  {
    icon: ClipboardCheck,
    title: "Sääolosuhteet",
    description:
      "Suomen vaihteleva ilmasto rasittaa kattoa: lumikuormat, pakkasen ja lämmön vaihtelu, kovat tuulet ja rankkasateet.",
  },
  {
    icon: FileText,
    title: "Asennuslaatu",
    description:
      "Aikaisempien töiden laatu vaikuttaa katon kuntoon. Huolimaton asennus voi aiheuttaa ongelmia jo muutaman vuoden kuluttua.",
  },
  {
    icon: MessageSquare,
    title: "Huoltohistoria",
    description:
      "Säännöllinen tarkastus ja pienet korjaukset pidentävät katon käyttöikää merkittävästi. Unohdettu katto voi päästä huonoon kuntoon huomaamatta.",
  },
];

export function KatonKuntokartoitusPage() {
  return (
    <main>
      <HeroSection
        title="Varaa maksuton arviokäynti"
        subtitle="Katon arviokäynti"
        description="Asiantuntijamme arvioi katon kunnon paikan päällä ja laatii sinulle yksityiskohtaisen tarjouksen. Arviokäynti on maksuton eikä sido sinua mihinkään."
        primaryCTA={{ label: "Täytä lomake", href: "#lomake" }}
        compact
      />

      {/* Form Section */}
      <section id="lomake" className="bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
          <div className="grid lg:grid-cols-2 gap-12 items-start">
            {/* Left - Trust & Info */}
            <div>
              <p className="text-sm font-semibold uppercase tracking-widest text-stone-500 mb-3">
                Maksuton arviokäynti
              </p>
              <h2 className="text-3xl sm:text-4xl font-bold text-stone-900 tracking-tight mb-6">
                Pyydä katon arviokäynti
              </h2>
              <p className="text-stone-600 leading-relaxed mb-8">
                Täytä lomake, niin asiantuntijamme ottaa sinuun yhteyttä 24 tunnin
                kuluessa. Sovimme kanssasi sopivan ajan arviokäynnille. Käynti on
                täysin maksuton eikä sido sinua mihinkään.
              </p>

              <div className="space-y-4 mb-8">
                {[
                  "Maksuton arviokäynti",
                  "Ei sitoutumista",
                  "Yksityiskohtainen tarjous",
                  "Rahoitusmahdollisuus esitetään",
                  "Henkilökohtainen yhteydenotto",
                ].map((item) => (
                  <div
                    key={item}
                    className="flex items-center gap-3 bg-stone-50 rounded-lg px-4 py-3"
                  >
                    <CheckCircle className="w-5 h-5 text-red-700 flex-shrink-0" />
                    <span className="text-sm font-medium text-stone-700">
                      {item}
                    </span>
                  </div>
                ))}
              </div>

              <div className="bg-stone-800 rounded-xl p-6 text-white">
                <h3 className="font-semibold mb-2">Mitä tapahtuu seuraavaksi?</h3>
                <ol className="space-y-3">
                  {[
                    "Otamme sinuun yhteyttä 24h kuluessa",
                    "Sovimme arviokäynnin ajankohdan",
                    "Asiantuntija arvioi katon paikan päällä",
                    "Saat kirjallisen tarjouksen",
                  ].map((step, i) => (
                    <li key={i} className="flex items-start gap-3 text-sm text-stone-300">
                      <span className="w-5 h-5 rounded-full bg-stone-700 flex items-center justify-center text-xs font-semibold text-white flex-shrink-0">
                        {i + 1}
                      </span>
                      {step}
                    </li>
                  ))}
                </ol>
              </div>
            </div>

            {/* Right - Form */}
            <div className="bg-stone-50 rounded-xl p-6 lg:p-8 border border-stone-200">
              <h3 className="text-xl font-semibold text-stone-900 mb-6">
                Pyydä arviokäynti
              </h3>
              <ContactForm variant="assessment" showRoofType showAddress />
            </div>
          </div>
        </div>
      </section>

      {/* Factors */}
      <section className="bg-stone-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
          <SectionHeader
            title="Mitkä asiat vaikuttavat katon kuntoon?"
            subtitle="Katon kunnon avaintekijät"
            description="Katon kuntoon vaikuttavat monet tekijät. Säännöllinen tarkastus auttaa havaitsemaan ongelmat ajoissa."
          />
          <div className="mt-10 lg:mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {factors.map((factor) => (
              <div
                key={factor.title}
                className="bg-white rounded-xl border border-stone-200 p-6"
              >
                <factor.icon className="w-8 h-8 text-red-800 mb-4" />
                <h3 className="text-lg font-semibold text-stone-900 mb-2">
                  {factor.title}
                </h3>
                <p className="text-sm text-stone-600 leading-relaxed">
                  {factor.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <FAQSection
        items={faqItems.filter((f) =>
          ["Arviokäynti", "Hinta", "Rahoitus"].includes(f.category)
        )}
        title="Kysymyksiä arviokäynnistä?"
        subtitle="Vastauksia yleisimpiin kysymyksiin"
      />

      {/* Final CTA */}
      <CTASection
        title="Varaa maksuton arviokäynti nyt"
        description="Pieni ongelma voi pahentua nopeasti. Pyydä maksuton arviokäynti ja tiedät missä mennään."
        buttonLabel="Varaa maksuton arviokäynti"
        light
      />
    </main>
  );
}
