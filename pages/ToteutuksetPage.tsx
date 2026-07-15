import { useState } from "react";
import { HeroSection } from "@/components/HeroSection";
import { ProjectCard } from "@/components/ProjectCard";
import { CTASection } from "@/components/CTASection";
import { projects, projectFilters } from "@/data/projects";

export function ToteutuksetPage() {
  const [activeFilter, setActiveFilter] = useState("Kaikki");

  const filteredProjects =
    activeFilter === "Kaikki"
      ? projects
      : activeFilter === "Kattoremontit"
      ? projects.filter((p) => p.workType === "Kattoremontti")
      : activeFilter === "Konesaumakatot"
      ? projects.filter((p) => p.roofType === "Konesaumakatto")
      : activeFilter === "Kattoturva"
      ? projects.filter((p) => p.workType === "Kattoturva")
      : activeFilter === "Peltityöt"
      ? projects.filter((p) => p.workType === "Peltityö")
      : projects;

  return (
    <main>
      <HeroSection
        title="Toteutukset"
        subtitle="Tehtyjä kattotöitä"
        description="Tutustu viimeisimpiin kattotöihimme Uudenmaan alueella. Jokainen projekti on toteutettu pitkän linjan peltisepän ammattitaidolla."
        compact
      />

      {/* Filters */}
      <section className="bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
          <div className="flex flex-wrap justify-center gap-2 mb-10">
            {projectFilters.map((filter) => (
              <button
                key={filter}
                onClick={() => setActiveFilter(filter)}
                className={`px-5 py-2.5 text-sm font-medium rounded-full transition-colors ${
                  activeFilter === filter
                    ? "bg-red-700 text-white"
                    : "bg-stone-100 text-stone-700 hover:bg-stone-200"
                }`}
              >
                {filter}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredProjects.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>

          {filteredProjects.length === 0 && (
            <div className="text-center py-16">
              <p className="text-stone-500">
                Ei toteutuksia valitulla suodattimella.
              </p>
            </div>
          )}
        </div>
      </section>

      {/* Stats */}
      <section className="bg-stone-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 text-center">
            {[
              { number: "10 000+", label: "Toteutettua kattoa" },
              { number: "35", label: "Vuoden kokemus" },
              { number: "1987", label: "Perustettu" },
              { number: "2024", label: "Keravan Vuoden Yrittäjä" },
            ].map((stat) => (
              <div key={stat.label} className="p-6">
                <p className="text-3xl lg:text-4xl font-bold text-stone-900 mb-2">
                  {stat.number}
                </p>
                <p className="text-sm text-stone-600">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <CTASection
        title="Haluatko nähdä lisää?"
        description="Ota yhteyttä, niin kerromme mielellämme lisää toteuttamistamme kohteista."
        buttonLabel="Ota yhteyttä"
        buttonHref="/yhteys"
        light
      />
    </main>
  );
}
