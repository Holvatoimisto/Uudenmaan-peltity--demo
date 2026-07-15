import { HeroSection } from "@/components/HeroSection";
import { SectionHeader } from "@/components/SectionHeader";
import { ArticleCard } from "@/components/ArticleCard";
import { CTASection } from "@/components/CTASection";
import { articles } from "@/data/articles";

export function OppaatPage() {
  return (
    <main>
      <HeroSection
        title="Oppaat ja artikkelit katoista"
        subtitle="Tietoa katoista"
        description="Kokoamme tälle sivulle hyödyllistä tietoa kattoremonteista, konesaumakatoista ja kattomateriaaleista. Tavoitteenamme on auttaa sinua tekemään harkittuja päätöksiä."
        compact
      />

      {/* Articles */}
      <section className="bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
          <SectionHeader
            title="Artikkelit"
            subtitle="Hyödyllistä tietoa katoista"
            description="Olemme koonneet tähän yleisimmät aiheet, jotka askarruttavat kattoremonttia harkitsevia."
          />
          <div className="mt-10 lg:mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {articles.map((article) => (
              <ArticleCard key={article.id} article={article} />
            ))}
          </div>
        </div>
      </section>

      {/* Info Section */}
      <section className="bg-stone-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
          <div className="max-w-3xl mx-auto text-center">
            <p className="text-sm font-semibold uppercase tracking-widest text-stone-500 mb-3">
              Tarvitsetko henkilökohtaista neuvontaa?
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold text-stone-900 tracking-tight mb-6">
              Jokainen katto on erilainen
            </h2>
            <p className="text-stone-600 leading-relaxed mb-8">
              Artikkelit tarjoavat yleistä tietoa, mutta jokainen katto on
              yksilöllinen. Jos mietit oman kattosi tilannetta, suosittelemme
              varaamaan maksuttoman arviokäynnin. Saat silloin
              henkilökohtaista neuvontaa ja selkeän arvion katon kunnosta.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <button
                onClick={() => (window.location.href = "/katon-kuntokartoitus")}
                className="inline-flex items-center gap-2 px-6 py-3.5 text-sm font-semibold text-white bg-red-700 rounded-md hover:bg-red-800 transition-colors"
              >
                Varaa maksuton arviokäynti
              </button>
              <button
                onClick={() => (window.location.href = "/yhteys")}
                className="inline-flex items-center gap-2 px-6 py-3.5 text-sm font-semibold text-stone-700 border border-stone-300 rounded-md hover:bg-white transition-colors"
              >
                Ota yhteyttä
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <CTASection
        title="Onko kattosi kunnosta epäselvyyttä?"
        description="Varaa maksuton arviokäynti ja saat selkeän arvion katon tilanteesta."
        buttonLabel="Varaa maksuton arviokäynti"
        light
      />
    </main>
  );
}
