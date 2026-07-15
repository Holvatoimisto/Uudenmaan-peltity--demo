import { CheckCircle, Phone } from "lucide-react";
import { HeroSection } from "@/components/HeroSection";
import { SectionHeader } from "@/components/SectionHeader";
import { FAQSection } from "@/components/FAQSection";
import { CTASection } from "@/components/CTASection";
import { faqItems } from "@/data/faq";
import { projects } from "@/data/projects";
import { ProjectCard } from "@/components/ProjectCard";

const serviceGroups = [
  {
    title: "Katon korjaus",
    items: [
      "Peltityöt ja pellitykset",
      "Kattoläpivientien tiivistys ja korjaus",
      "Vesikourujen ja sadevesijärjestelmien korjaus",
      "Kattoikkunoiden ja kattokupujen asennus ja vaihto",
    ],
  },
  {
    title: "Katon huolto",
    items: [
      "Katon pesu ja puhdistus",
      "Katon maalaus ja pinnoitus",
      "Lumenpudotus ja talvihuolto",
    ],
  },
  {
    title: "Kattoturva",
    items: [
      "Kattotikkaat ja seinätikkaat",
      "Kattosillat ja huoltosillat",
      "Lumiesteet",
      "Kattoturvatuotteet",
    ],
  },
];

export function KatonKorjausPage() {
  return (
    <main>
      <HeroSection
        title="Katon korjaus, huolto ja kattoturva"
        subtitle="Kattopalvelut"
        description="Teemme kaikki katon korjaus- ja huoltotyöt yli 35 vuoden kokemuksella. Pienistä peltikorjauksista laajoihin kattohuoltoihin – oma peltisepänverstas takaa nopeat toimitukset."
        primaryCTA={{ label: "Kerro katon tilanteesta", href: "/yhteys" }}
        compact
      />

      {/* Service Groups */}
      <section className="bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
          <SectionHeader
            title="Kattopalvelut laaja-alaisesti"
            subtitle="Kaikki katto- ja rakennuspeltityöt"
            description="Olemme kattoremontteihin erikoistunut peltisepänliike. Toteutamme kaikki tarvittavat katto- ja rakennuspeltityöt saneeraajille ja uudiskohteille mittatilaustyönä."
          />
          <div className="mt-10 lg:mt-12 grid grid-cols-1 lg:grid-cols-3 gap-8">
            {serviceGroups.map((group) => (
              <div
                key={group.title}
                className="bg-stone-50 rounded-xl border border-stone-200 p-6"
              >
                <h3 className="text-xl font-semibold text-stone-900 mb-4">
                  {group.title}
                </h3>
                <ul className="space-y-3">
                  {group.items.map((item) => (
                    <li key={item} className="flex items-start gap-3">
                      <CheckCircle className="w-5 h-5 text-red-700 mt-0.5 flex-shrink-0" />
                      <span className="text-sm text-stone-600">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Emergency */}
      <section className="bg-stone-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
          <div className="bg-stone-800 rounded-xl p-8 text-white text-center max-w-3xl mx-auto">
            <h2 className="text-2xl font-bold mb-4">
              Tarvitsetko pikaista apua katolle?
            </h2>
            <p className="text-stone-300 mb-6">
              Jos katolla on äkillinen vuoto tai myrskyvaurio, ota yhteyttä
              välittömästi. Pyrimme reagoimaan nopeasti.
            </p>
            <a
              href="tel:092940100"
              className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold text-stone-900 bg-white rounded-md hover:bg-stone-100 transition-colors"
            >
              <Phone className="w-4 h-4" />
              Soita 09 294 0100
            </a>
          </div>
        </div>
      </section>

      {/* Example Projects */}
      <section className="bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
          <SectionHeader
            title="Korjaus- ja huoltototeutuksia"
            subtitle="Esimerkkejä kohteistamme"
          />
          <div className="mt-10 lg:mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {projects
              .filter((p) => p.workType === "Katon korjaus" || p.workType === "Kattoturva" || p.workType === "Peltityö")
              .map((project) => (
                <ProjectCard key={project.id} project={project} />
              ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <FAQSection
        items={faqItems.filter((f) =>
          ["Katon korjaus", "Toimialue"].includes(f.category)
        )}
        title="Kysymyksiä katon korjauksesta?"
        subtitle="Vastauksia yleisimpiin kysymyksiin"
      />

      {/* Final CTA */}
      <CTASection
        title="Katossa ongelma?"
        description="Kerro tilanteesta, niin arvioimme vaurion ja annamme suosituksen."
        buttonLabel="Ota yhteyttä"
        buttonHref="/yhteys"
        light
      />
    </main>
  );
}
