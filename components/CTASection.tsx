import { useNavigate } from "react-router-dom";
import { ArrowRight, Phone, Star } from "lucide-react";
import { siteConfig } from "@/data/siteConfig";

interface CTASectionProps {
  title?: string;
  description?: string;
  buttonLabel?: string;
  buttonHref?: string;
  secondaryText?: string;
  light?: boolean;
}

export function CTASection({
  title = "Aloitetaan kattosi arviointi",
  description = "Pyydä maksuton arviokäynti, niin asiantuntijamme arvioi katon kunnon ja laatii sinulle selkeän ehdotuksen ilman sitoutumista.",
  buttonLabel = "Varaa maksuton arviokäynti",
  buttonHref = "/katon-kuntokartoitus",
  secondaryText = siteConfig.contact.phone,
}: CTASectionProps) {
  const navigate = useNavigate();

  return (
    <section className="relative overflow-hidden bg-white">
      {/* Background band — black roof wallpaper, ~90% section height */}
      <div
        className="absolute inset-x-0 top-[4%] bottom-0 z-0"
        aria-hidden="true"
      >
        {/* Roof image */}
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: "url(/images/cta-roof-bg.jpg)" }}
        />
        {/* Premium overlay — soft, preserves roof texture */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(135deg, rgba(15,15,15,0.80) 0%, rgba(20,15,15,0.75) 50%, rgba(15,15,15,0.82) 100%)",
          }}
        />
        {/* Very subtle edge softening */}
        <div
          className="absolute inset-x-0 top-0 h-8"
          style={{
            background: "linear-gradient(to bottom, rgba(0,0,0,0.08), transparent)",
          }}
        />
        <div
          className="absolute inset-x-0 bottom-0 h-8"
          style={{
            background: "linear-gradient(to top, rgba(0,0,0,0.08), transparent)",
          }}
        />
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center">
          {/* Left: Copy */}
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-white/40 mb-3">
              Ota yhteyttä
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-tight leading-tight">
              {title}
            </h2>
            <p className="mt-4 text-base text-white/55 leading-relaxed max-w-md">
              {description}
            </p>

            {/* Trust row */}
            <div className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-2">
              <div className="flex items-center gap-1.5 text-white/50">
                <Star className="w-3.5 h-3.5 text-amber-500/70 fill-amber-500/70" />
                <span className="text-xs font-medium">4,6 / 5 Google</span>
              </div>
              <div className="w-px h-3 bg-white/15" />
              <span className="text-xs font-medium text-white/50">127 arvostelua</span>
              <div className="w-px h-3 bg-white/15" />
              <span className="text-xs font-medium text-white/50">35+ vuotta</span>
              <div className="w-px h-3 bg-white/15" />
              <span className="text-xs font-medium text-white/50">Koko Uusimaa</span>
            </div>
          </div>

          {/* Right: CTA */}
          <div className="lg:text-right">
            <button
              onClick={() => navigate(buttonHref)}
              className="inline-flex items-center gap-2 px-8 py-4 text-base font-semibold text-white bg-red-700 rounded-md hover:bg-red-800 transition-colors shadow-lg"
            >
              {buttonLabel}
              <ArrowRight className="w-5 h-5" />
            </button>

            {/* Secondary contact */}
            <div className="mt-5 flex items-center gap-2 lg:justify-end text-white/50">
              <Phone className="w-3.5 h-3.5" />
              <span className="text-sm">Soita suoraan: <span className="text-white/70 font-medium">{secondaryText}</span></span>
            </div>

            {/* Supporting note */}
            <p className="mt-3 text-xs text-white/35 lg:text-right">
              Maksuton arviokäynti · Ei sitoutumista · Saat arvion kohteeseesi
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
