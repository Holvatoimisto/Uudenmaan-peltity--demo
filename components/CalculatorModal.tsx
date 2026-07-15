import { X } from "lucide-react";
import { CalculatorWizard } from "./CalculatorWizard";
import type { useCalculator } from "@/hooks/useCalculator";

interface CalculatorModalProps {
  calc: ReturnType<typeof useCalculator>;
}

export function CalculatorModal({ calc }: CalculatorModalProps) {
  if (!calc.isOpen) return null;

  const progress = calc.step === 0 ? 0 : calc.step >= 11 ? 100 : ((calc.step - 0) / 10) * 100;

  return (
    <div className="fixed inset-0 z-[100] flex items-start justify-center overflow-y-auto">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/50 backdrop-blur-sm transition-opacity"
        onClick={calc.close}
      />

      {/* Modal */}
      <div className="relative z-10 w-full max-w-3xl mx-4 my-6 sm:my-10 bg-white rounded-2xl shadow-2xl overflow-hidden animate-in fade-in zoom-in-95 duration-200">
        {/* Progress bar */}
        {calc.step > 0 && calc.step < 12 && (
          <div className="w-full h-1 bg-stone-100">
            <div
              className="h-full bg-red-700 transition-all duration-500 ease-out"
              style={{ width: `${progress}%` }}
            />
          </div>
        )}

        {/* Close button */}
        <button
          onClick={calc.close}
          className="absolute top-4 right-4 z-20 p-2 rounded-full text-stone-400 hover:text-stone-700 hover:bg-stone-100 transition-colors"
          aria-label="Sulje"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Content */}
        <div className="p-6 sm:p-10 min-h-[480px]">
          <CalculatorWizard calc={calc} />
        </div>
      </div>
    </div>
  );
}
