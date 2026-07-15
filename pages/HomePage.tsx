import { useNavigate, Link } from "react-router-dom";
import { ArrowRight, Award, Users, Factory, MapPin, ChevronRight } from "lucide-react";
import { HeroSection } from "@/components/HeroSection";
import { SectionHeader } from "@/components/SectionHeader";
import { ProcessSteps } from "@/components/ProcessSteps";
import { ProjectCard } from "@/components/ProjectCard";
import { ReviewCarousel } from "@/components/ReviewCarousel";
import { CTASection } from "@/components/CTASection";
import { FAQSection } from "@/components/FAQSection";
import { CalculatorCTA } from "@/components/CalculatorCTA";
import { CalculatorModal } from "@/components/CalculatorModal";
import { useCalculator } from "@/hooks/useCalculator";
import { projects } from "@/data/projects";
import { testimonials } from "@/data/testimonials";
import { faqItems } from "@/data/faq";
import { siteConfig } from "@/data/siteConfig";

export function HomePage() {
  const navigate = useNavigate();
  const calc = useCalculator();

  return (
    <main>
      {/* Hero */}
      <HeroSection
        title="Kattotöitä peltisepän ammattitaidolla jo vuodesta 1987"
        subtitle="Uudenmaan Peltityö Oy"
        description="Kattoremontit ja kattotyöt koko Uudellamaalla. Yli 35 vuoden kokemuksella toteutamme konesaumakatot, kattoremontit ja rakennuspeltityöt omalla verstaallamme Keravalla."
        primaryCTA={{ label: "Varaa maksuton arviokäynti", href: "/katon-kuntokartoitus" }}
        secondaryCTA={{ label: "Katso toteutukset", href: "/toteutukset" }}
      />

      {/* Partner logos */}
      <section className="bg-stone-50 border-b border-stone-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 lg:py-8">
          <div className="flex items-center justify-center gap-8 lg:gap-14 overflow-x-auto scrollbar-hide">
            {[
              { src: "/images/logo-rala.png", alt: "RALA Patevyys" },
              { src: "/images/logo-aaa.png", alt: "AAA Korkein luottoluokitus" },
              { src: "/images/logo-pisko.png", alt: "Pisko" },
              { src: "/images/logo-luotettava-kumppani.png", alt: "Luotettava Kumppani" },
              { src: "/images/logo-suomen-vahvimmat.png", alt: "Suomen Vahvimmat Platina" },
              { src: "/images/logo-spyry.png", alt: "SPYRY Suomen Peltiseppayrittajat" },
              { src: "/images/logo-ruukki.png", alt: "Hyvaksytty Ruukki Kumppani" },
            ].map((logo) => (
              <img
                key={logo.src}
                src={logo.src}
                alt={logo.alt}
                className="h-10 lg:h-14 w-auto object-contain flex-shrink-0 opacity-55 hover:opacity-85 transition-opacity"
                loading="lazy"
              />
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
          <SectionHeader
            title="Miksi Uudenmaan Peltityö?"
            subtitle="Peltisepän ammattitaitoa vuosikymmeniltä"
            description="Olemme yksi PK-seudun vanhimmista peltisepänliikkeistä. Toteutamme kattotöitä ja rakennuspeltityötä saneeraajille ja uudiskohteille mittatilaustyönä."
          />
          {/* Two-column content */}
          <div className="mt-10 lg:mt-14 grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-14 items-center">
            {/* Left: 2x2 trust grid */}
            <div className="grid grid-cols-2 gap-6">
              {[
                {
                  icon: Award,
                  title: "Keravan Vuoden Yrittaja 2024",
                  text: "Tunnustus pitkajanteisesta tyosta ja paikallisen yrittajyyden edistamisesta.",
                },
                {
                  icon: Factory,
                  title: "Oma verstas Keravalla",
                  text: "Valmistamme kattopeltituotteet itse. Laatu ja nopeat toimitusajat taattu.",
                },
                {
                  icon: Users,
                  title: "10 000+ asiakasta",
                  text: "Palvelleet asiakkaita vuodesta 1987. Omakotitaloista kerrostaloihin.",
                },
                {
                  icon: MapPin,
                  title: "Koko Uusimaa",
                  text: "Palvelemme Helsingista Porvooseen. Oma verstas Keravalla.",
                },
              ].map((item) => (
                <div key={item.title} className="flex items-center gap-4 p-5 bg-stone-50 rounded-xl">
                  <div className="w-14 h-14 rounded-xl bg-white flex items-center justify-center flex-shrink-0 shadow-sm">
                    <item.icon className="w-7 h-7 text-red-800" />
                  </div>
                  <div>
                    <h3 className="text-base font-semibold text-stone-900 leading-snug mb-1">
                      {item.title}
                    </h3>
                    <p className="text-sm text-stone-500 leading-relaxed">
                      {item.text}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* Right: image */}
            <div className="aspect-[4/3] rounded-xl overflow-hidden bg-stone-100">
              <img
                src="/images/why-choose-aerial.jpg"
                alt="Uudenmaan Peltityon kattoremontti ilmasta"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="bg-[#FAF8F5]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
          {/* Header: left title + right CTA */}
          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-10 lg:mb-12">
            <div>
              <p className="text-xs font-semibold tracking-[0.12em] uppercase text-stone-400 mb-2">
                Asiakkaidemme kokemuksia
              </p>
              <h2 className="text-3xl lg:text-4xl font-bold text-stone-900 tracking-tight">
                Mitä asiakkaamme sanovat
              </h2>
            </div>
            <a
              href="https://www.google.com/search?sa=X&sca_esv=151 outing&q=Uudenmaan+Peltity%C3%B6+Oy&ludocid=1288613754619982908&lsig=AB86z5Ww7dLCpE5qg2pcPheOHCr7#lkt=LocalPoiReviews"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium text-stone-700 border border-stone-300 rounded-md hover:bg-white hover:text-red-700 hover:border-red-200 transition-colors self-start sm:self-auto"
            >
              Katso kaikki 127 arvostelua
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>

          <ReviewCarousel testimonials={testimonials} />
        </div>
      </section>

      {/* Services */}
      <section className="bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-10 lg:mb-12">
            <SectionHeader
              title="Palvelumme"
              subtitle="Kattotöitä peltisepän ammattitaidolla"
              description="Toteutamme kaikki katto- ja rakennuspeltityöt kohteen koosta riippumatta. Erityisosaamistamme ovat konesaumakatot."
              align="left"
              className="mb-0"
            />
            <Link
              to="/kattoremontti"
              className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium text-stone-700 border border-stone-300 rounded-md hover:bg-stone-50 hover:text-red-700 hover:border-red-200 transition-colors self-start sm:self-auto"
            >
              Katso kaikki palvelut
              <ChevronRight className="w-4 h-4" />
            </Link>
          </div>

          {/* Row 1: 2 featured cards with images */}
          <div className="mt-10 lg:mt-12 grid grid-cols-1 lg:grid-cols-2 gap-5">
            {/* Card 1 — Featured */}
            <div className="group bg-stone-50 rounded-xl border border-stone-200 overflow-hidden hover:border-stone-300 hover:shadow-sm transition-all flex flex-col">
              <div className="aspect-[16/10] overflow-hidden">
                <img
                  src="/images/service-remontti.png"
                  alt="Kattoremontit ja peltikatot"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
              </div>
              <div className="p-6 flex flex-col flex-1">
                <h3 className="text-xl font-bold text-stone-900 mb-2">
                  Kattoremontit ja peltikatot
                </h3>
                <p className="text-sm text-stone-600 leading-relaxed mb-4">
                  Erityisosaamistamme ovat perinteikkäät aidot konesaumakatot, jotka kestävät jopa 100 vuotta. Teemme kaikenlaiset kattoremontit omakotitaloista kerrostaloihin.
                </p>
                <div className="flex flex-wrap gap-x-4 gap-y-1.5 mb-5">
                  {["Konesaumakatot", "Kattoremontit", "Kattopellit"].map((s) => (
                    <Link key={s} to="/kattoremontti" className="group/item inline-flex items-center gap-1 text-sm text-stone-600 hover:text-red-700 transition-colors">
                      {s}
                      <ChevronRight className="w-3.5 h-3.5 opacity-0 -translate-x-1 group-hover/item:opacity-100 group-hover/item:translate-x-0 transition-all" />
                    </Link>
                  ))}
                </div>
                <div className="mt-auto">
                  <Link to="/kattoremontti" className="inline-flex items-center gap-1.5 text-sm font-semibold text-red-700 hover:text-red-800 transition-colors">
                    Lue lisää <ChevronRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            </div>

            {/* Card 2 — Featured */}
            <div className="group bg-stone-50 rounded-xl border border-stone-200 overflow-hidden hover:border-stone-300 hover:shadow-sm transition-all flex flex-col">
              <div className="aspect-[16/10] overflow-hidden">
                <img
                  src="/images/service-peltiseppa.png"
                  alt="Peltisepän työt ja sadevesijärjestelmät"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
              </div>
              <div className="p-6 flex flex-col flex-1">
                <h3 className="text-xl font-bold text-stone-900 mb-2">
                  Peltisepän työt ja sadevesijärjestelmät
                </h3>
                <p className="text-sm text-stone-600 leading-relaxed mb-4">
                  Rakennuspeltityöt ja sadevesijärjestelmät omalla verstaallamme Keravalla mittatilaustyönä. Kattopellitykset, vesikourut ja läpiviennit ammattitaidolla.
                </p>
                <div className="flex flex-wrap gap-x-4 gap-y-1.5 mb-5">
                  {["Peltisepän työt", "Vesikourut", "Kattoläpiviennit", "Kattoikkunat"].map((s) => (
                    <Link key={s} to="/katon-korjaus" className="group/item inline-flex items-center gap-1 text-sm text-stone-600 hover:text-red-700 transition-colors">
                      {s}
                      <ChevronRight className="w-3.5 h-3.5 opacity-0 -translate-x-1 group-hover/item:opacity-100 group-hover/item:translate-x-0 transition-all" />
                    </Link>
                  ))}
                </div>
                <div className="mt-auto">
                  <Link to="/katon-korjaus" className="inline-flex items-center gap-1.5 text-sm font-semibold text-red-700 hover:text-red-800 transition-colors">
                    Lue lisää <ChevronRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            </div>
          </div>

          {/* Row 2: 3 standard cards with images */}
          <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {/* Card 3 */}
            <div className="group bg-stone-50 rounded-xl border border-stone-200 overflow-hidden hover:border-stone-300 hover:shadow-sm transition-all flex flex-col">
              <div className="aspect-[4/3] overflow-hidden">
                <img
                  src="/images/service-turva.png"
                  alt="Kattoturva"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
              </div>
              <div className="p-5 flex flex-col flex-1">
                <h3 className="text-lg font-bold text-stone-900 mb-2">Kattoturva</h3>
                <p className="text-sm text-stone-600 leading-relaxed mb-4">
                  Kattohuoltoon ja kattoturvaan liittyvät palvelut ammattilaiselta vuosikymmenten kokemuksella.
                </p>
                <div className="flex flex-wrap gap-x-3 gap-y-1 mb-4">
                  {["Kattoturvatuotteet", "Tikkaat", "Kattosillat", "Lumiesteet"].map((s) => (
                    <Link key={s} to="/katon-korjaus" className="group/item inline-flex items-center gap-1 text-sm text-stone-600 hover:text-red-700 transition-colors">
                      {s}
                      <ChevronRight className="w-3.5 h-3.5 opacity-0 -translate-x-1 group-hover/item:opacity-100 group-hover/item:translate-x-0 transition-all" />
                    </Link>
                  ))}
                </div>
                <div className="mt-auto">
                  <Link to="/katon-korjaus" className="inline-flex items-center gap-1.5 text-sm font-semibold text-red-700 hover:text-red-800 transition-colors">
                    Lue lisää <ChevronRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            </div>

            {/* Card 4 */}
            <div className="group bg-stone-50 rounded-xl border border-stone-200 overflow-hidden hover:border-stone-300 hover:shadow-sm transition-all flex flex-col">
              <div className="aspect-[4/3] overflow-hidden">
                <img
                  src="/images/service-huolto.png"
                  alt="Katon huoltopalvelut"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
              </div>
              <div className="p-5 flex flex-col flex-1">
                <h3 className="text-lg font-bold text-stone-900 mb-2">Katon huoltopalvelut</h3>
                <p className="text-sm text-stone-600 leading-relaxed mb-4">
                  Säännöllinen kattohuolto pidentää katon käyttöikää ja ennakoi kalliit vauriot.
                </p>
                <div className="flex flex-wrap gap-x-3 gap-y-1 mb-4">
                  {["Kattohuolto", "Kattopesut", "Katon maalaukset", "Lumenpudotukset"].map((s) => (
                    <Link key={s} to="/katon-korjaus" className="group/item inline-flex items-center gap-1 text-sm text-stone-600 hover:text-red-700 transition-colors">
                      {s}
                      <ChevronRight className="w-3.5 h-3.5 opacity-0 -translate-x-1 group-hover/item:opacity-100 group-hover/item:translate-x-0 transition-all" />
                    </Link>
                  ))}
                </div>
                <div className="mt-auto">
                  <Link to="/katon-korjaus" className="inline-flex items-center gap-1.5 text-sm font-semibold text-red-700 hover:text-red-800 transition-colors">
                    Lue lisää <ChevronRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            </div>

            {/* Card 5 */}
            <div className="group bg-stone-50 rounded-xl border border-stone-200 overflow-hidden hover:border-stone-300 hover:shadow-sm transition-all flex flex-col">
              <div className="aspect-[4/3] overflow-hidden">
                <img
                  src="/images/service-taloyhtio.png"
                  alt="Taloyhtiöiden kattotyöt"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
              </div>
              <div className="p-5 flex flex-col flex-1">
                <h3 className="text-lg font-bold text-stone-900 mb-2">Taloyhtiöiden kattotyöt</h3>
                <p className="text-sm text-stone-600 leading-relaxed mb-4">
                  Kattoremontit ja kattotyöt taloyhtiöille, kerrostaloille ja suuremmille kiinteistöille.
                </p>
                <div className="flex flex-wrap gap-x-3 gap-y-1 mb-4">
                  {["Taloyhtiöiden kattoremontit", "Kerrostalojen kattoremontit"].map((s) => (
                    <Link key={s} to="/kattoremontti" className="group/item inline-flex items-center gap-1 text-sm text-stone-600 hover:text-red-700 transition-colors">
                      {s}
                      <ChevronRight className="w-3.5 h-3.5 opacity-0 -translate-x-1 group-hover/item:opacity-100 group-hover/item:translate-x-0 transition-all" />
                    </Link>
                  ))}
                </div>
                <div className="mt-auto">
                  <Link to="/kattoremontti" className="inline-flex items-center gap-1.5 text-sm font-semibold text-red-700 hover:text-red-800 transition-colors">
                    Lue lisää <ChevronRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* Process */}
      <ProcessSteps />

      {/* Calculator CTA */}
      <CalculatorCTA onOpen={calc.open} />

      {/* Featured Projects */}
      <section className="bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-10 lg:mb-12">
            <SectionHeader
              title="Toteutukset"
              subtitle="Tehtyjä kattotöitä"
              description="Tutustu viimeisimpiin kattotöihimme Uudenmaan alueella."
              align="left"
              className="mb-0"
            />
            <button
              onClick={() => navigate("/toteutukset")}
              className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium text-stone-700 border border-stone-300 rounded-md hover:bg-stone-50 transition-colors self-start sm:self-auto"
            >
              Katso kaikki toteutukset
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {projects.slice(0, 3).map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>
        </div>
      </section>

      {/* Service Areas */}
      <section className="bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
          <SectionHeader
            title="Toimialueemme"
            subtitle="Palvelemme koko Uudellamaalla"
            description="Toteutamme kattotyöt koko Uudenmaan alueella. Oma peltisepänverstaamme Keravalla takaa nopeat toimitukset."
          />
          <div className="mt-10 flex flex-wrap justify-center gap-3">
            {siteConfig.serviceAreas.map((area) => (
              <span
                key={area}
                className="px-5 py-2.5 bg-stone-100 text-stone-700 rounded-full text-sm font-medium"
              >
                {area}
              </span>
            ))}
            <span className="px-5 py-2.5 bg-stone-100 text-stone-700 rounded-full text-sm font-medium">
              Muu Uusimaa
            </span>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <FAQSection
        items={faqItems.slice(0, 6)}
        title="Usein kysyttyä"
        subtitle="Vastauksia yleisimpiin kysymyksiin"
      />

      {/* Final CTA */}
      <CTASection />

      {/* Calculator Modal */}
      <CalculatorModal calc={calc} />
    </main>
  );
}
