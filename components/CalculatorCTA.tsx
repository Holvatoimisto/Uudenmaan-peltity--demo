import { Calculator } from "lucide-react";

interface CalculatorCTAProps {
  onOpen: () => void;
}

export function CalculatorCTA({ onOpen }: CalculatorCTAProps) {
  return (
    <section className="bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-6 bg-stone-50 rounded-2xl border border-stone-200 p-8 lg:p-10">
          <div>
            <p className="text-[10px] font-semibold tracking-[0.15em] uppercase text-stone-400 mb-2">
              Hintalaskuri
            </p>
            <h3 className="text-xl lg:text-2xl font-bold text-stone-900 tracking-tight">
              Mietityttääkö hinta?
            </h3>
            <p className="mt-2 text-sm text-stone-500 leading-relaxed max-w-md">
              Laske kattoremontillesi suuntaa-antava hinta nopeasti ja helposti.
            </p>
          </div>
          <button
            onClick={onOpen}
            className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-red-700 rounded-md hover:bg-red-800 transition-colors shadow-sm flex-shrink-0"
          >
            <Calculator className="w-4 h-4" />
            Laske hinta hintalaskurilla
          </button>
        </div>
      </div>
    </section>
  );
}
