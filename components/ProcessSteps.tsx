import { processSteps } from "@/data/services";

interface ProcessStepsProps {
  steps?: typeof processSteps;
  title?: string;
  subtitle?: string;
}

export function ProcessSteps({
  steps = processSteps,
  title = "Kattoremontin prosessi",
  subtitle = "Näin työ etenee",
}: ProcessStepsProps) {
  return (
    <section className="relative overflow-hidden bg-white">
      {/* Background band — red roof texture, ~90% section height */}
      <div
        className="absolute inset-x-0 top-[4%] bottom-[4%] z-0"
        aria-hidden="true"
      >
        {/* Roof image */}
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: "url(/images/red-roof-band.jpg)",
          }}
        />
        {/* Subtle white overlay for text readability */}
        <div className="absolute inset-0 bg-white/[0.86]" />
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
        <div className="text-center mb-12 lg:mb-16">
          <p className="text-sm font-semibold uppercase tracking-widest text-stone-500 mb-3">
            {subtitle}
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold text-stone-900 tracking-tight">
            {title}
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6 lg:gap-4">
          {steps.map((step, index) => (
            <div
              key={step.number}
              className="group relative cursor-default transition-transform duration-300 ease-out lg:hover:-translate-y-1.5"
            >
              {/* Connector line */}
              {index < steps.length - 1 && (
                <div className="hidden lg:block absolute top-8 left-[60%] right-0 h-px bg-stone-200 group-hover:bg-stone-300 transition-colors duration-300" />
              )}
              <div className="text-center">
                {/* Number circle */}
                <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-stone-100 group-hover:bg-stone-50 group-hover:shadow-sm transition-all duration-300 mb-4">
                  <span className="text-xl font-bold text-stone-800 group-hover:text-red-700 transition-colors duration-300">
                    {step.number}
                  </span>
                </div>
                <h3 className="text-lg font-semibold text-stone-900 group-hover:text-stone-950 transition-colors duration-300 mb-2">
                  {step.title}
                </h3>
                <p className="text-sm text-stone-600 leading-relaxed">
                  {step.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
