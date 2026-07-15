import { HeroSection } from "@/components/HeroSection";
import { SectionHeader } from "@/components/SectionHeader";
import { CTASection } from "@/components/CTASection";


const features = [
  {
    title: "2 500 € – 50 000 €",
    text: "Rahoitus kattoremonttiin tai muihin kattotöihin joustavalla lainasummalla.",
  },
  {
    title: "1. kuukausi korotonta",
    text: "Maksuvapaata aikaa. Voit keskittyä kattoremonttiin ilman välitöntä maksukuormaa.",
  },
  {
    title: "Käsittelyaika 1–2 arkipäivää",
    text: "Rahoitushakemus käsitellään nopeasti. Saat päätöksen ja maksuerittelyn sähköpostitse.",
  },
  {
    title: "OP:n rahoituspalvelu",
    text: "Luotettava ja turvallinen rahoitus läpi koko kattoremontin.",
  },
];

const steps = [
  "Täytä rahoitushakemus netissä",
  "Saat luottopäätöksen 1–2 arkipäivässä",
  "Rahoitussopimus sähköpostitse",
  "Kattoremontti alkaa sovitusti",
];

export function RahoitusPage() {
  return (
    <main>
      <HeroSection
        title="Rahoita kattoremonttisi joustavasti"
        subtitle="Rahoitus"
        description="Tarjoamme OP:n rahoituspalvelun kautta mahdollisuuden maksaa kattoremontti osamaksulla. Rahoitus onnistuu 2 500 € – 50 000 € väliltä."
        primaryCTA={{ label: "Hae rahoitusta", href: "https://www.op.fi/yritykset/rahoitus" }}
        compact
      />

      {/* Features */}
      <section className="bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
          <SectionHeader
            title="Miksi rahoittaa kattoremontti?"
            subtitle="Joustavaa rahoitusta kattotöihin"
          />
          <div className="mt-10 lg:mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((item) => (
              <div
                key={item.title}
                className="bg-stone-50 rounded-xl border border-stone-200 p-6 text-center"
              >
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

      {/* How it works */}
      <section className="bg-stone-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
          <div className="grid lg:grid-cols-2 gap-10 items-start">
            <div>
              <p className="text-sm font-semibold uppercase tracking-widest text-stone-500 mb-3">
                Nain se toimii
              </p>
              <h2 className="text-3xl sm:text-4xl font-bold text-stone-900 tracking-tight mb-6">
                Kattoremontin rahoitus vaihe vaiheelta
              </h2>
              <p className="text-stone-600 leading-relaxed mb-8">
                Rahoitushakemus on helppo ja nopea täyttää. Saat päätöksen
                1–2 arkipäivässä, ja kattoremontti voi alkaa heti sovitusti.
                Rahoitus kattaa koko remontin materiaalit ja työn.
              </p>
              <ol className="space-y-4">
                {steps.map((step, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <span className="w-8 h-8 rounded-full bg-red-700 flex items-center justify-center text-sm font-bold text-white flex-shrink-0">
                      {i + 1}
                    </span>
                    <span className="text-stone-700 pt-1">{step}</span>
                  </li>
                ))}
              </ol>
            </div>
            <div className="bg-white rounded-xl border border-stone-200 p-6 lg:p-8">
              <h3 className="text-xl font-semibold text-stone-900 mb-4">
                Usein kysyttyä rahoituksesta
              </h3>
              <div className="space-y-4">
                {[
                  {
                    q: "Kuka voi hakea rahoitusta?",
                    a: "Rahoitusta voivat hakea yksityishenkilot ja yritykset. Hakijan tulee olla 18-vuotias ja asunut Suomessa vahintään kaksi vuotta.",
                  },
                  {
                    q: "Onko ensimmainen kuukausi todella koroton?",
                    a: "Kyllä, ensimmainen kuukausi on korotonta ja kulutonta. Maksat vasta toisesta kuukaudesta alkaen.",
                  },
                  {
                    q: "Voinko maksaa rahoituksen takaisin etuajassa?",
                    a: "Kyllä, voit maksaa rahoituksen takaisin etuajassa ilman lisakuluja.",
                  },
                ].map((faq) => (
                  <div key={faq.q}>
                    <h4 className="text-sm font-semibold text-stone-900 mb-1">
                      {faq.q}
                    </h4>
                    <p className="text-sm text-stone-600 leading-relaxed">
                      {faq.a}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <CTASection
        title="Aloita kattoremonttisi rahoitus"
        description="Tayta rahoitushakemus ja saat paatoksen 1–2 arkipaivassa. Ensimmainen kuukausi on korotonta."
        buttonLabel="Hae rahoitusta"
        buttonHref="https://www.op.fi/yritykset/rahoitus"
        light
      />
    </main>
  );
}
