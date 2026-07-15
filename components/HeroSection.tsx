import { useNavigate } from "react-router-dom";
import { ArrowRight, ChevronRight, Award, Users, Star } from "lucide-react";

interface HeroSectionProps {
  title: string;
  subtitle?: string;
  description?: string;
  primaryCTA?: { label: string; href: string };
  secondaryCTA?: { label: string; href: string };
  badges?: string[];
  compact?: boolean;
}

export function HeroSection({
  title,
  subtitle,
  description,
  primaryCTA = { label: "Varaa maksuton arviokäynti", href: "/katon-kuntokartoitus" },
  secondaryCTA,
  compact = false,
}: HeroSectionProps) {
  const navigate = useNavigate();

  return (
    <section
      className={`relative bg-stone-900 overflow-hidden ${
        compact ? "py-16 lg:py-20" : "py-20 lg:py-24"
      }`}
    >
      {/* Background video */}
      <div className="absolute inset-0 z-0">
        <video
          autoPlay
          muted
          loop
          playsInline
          poster="/images/hero-poster.jpg"
          className="absolute inset-0 w-full h-full object-cover"
          aria-hidden="true"
        >
          <source src="/images/hero-drone-v2.mp4" type="video/mp4" />
        </video>
      </div>

      {/* Dark overlay — stronger on left for text readability */}
      <div
        className="absolute inset-0 z-[1]"
        style={{
          background:
            "linear-gradient(to right, rgba(15,15,15,0.88) 0%, rgba(15,15,15,0.70) 40%, rgba(15,15,15,0.35) 70%, rgba(15,15,15,0.20) 100%)",
        }}
      />

      {/* Subtle top gradient for header readability */}
      <div
        className="absolute inset-x-0 top-0 z-[2] h-24 lg:h-28 pointer-events-none"
        style={{
          background:
            "linear-gradient(to bottom, rgba(15,15,15,0.35) 0%, rgba(15,15,15,0) 100%)",
        }}
      />

      {/* Content — top padding to clear fixed header */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-4 lg:pt-6">
        <div className="max-w-2xl">
          {subtitle && (
            <p className="text-xs sm:text-sm font-semibold uppercase tracking-widest text-white/50 mb-4">
              {subtitle}
            </p>
          )}
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white tracking-tight leading-tight">
            {title}
          </h1>
          {description && (
            <p className="mt-5 text-base lg:text-lg text-white/70 leading-relaxed max-w-xl">
              {description}
            </p>
          )}
          <div className="mt-7 flex flex-wrap items-center gap-3">
            {primaryCTA && (
              <button
                onClick={() => navigate(primaryCTA.href)}
                className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-red-700 rounded-md hover:bg-red-800 transition-colors shadow-sm"
              >
                {primaryCTA.label}
                <ArrowRight className="w-4 h-4" />
              </button>
            )}
            {secondaryCTA && (
              <button
                onClick={() => navigate(secondaryCTA.href)}
                className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-white border border-white/25 rounded-md hover:bg-white/10 transition-colors"
              >
                {secondaryCTA.label}
                <ChevronRight className="w-4 h-4" />
              </button>
            )}
          </div>

          {/* Trust badges */}
          <div className="mt-6 flex flex-wrap lg:flex-nowrap gap-2">
            {/* Card 1 */}
            <div className="inline-flex items-center gap-2.5 px-4 py-2.5 bg-black/30 backdrop-blur-sm rounded-md flex-shrink-0">
              <Award className="w-4 h-4 text-white/70 flex-shrink-0" />
              <span className="text-xs font-medium text-white/90 leading-snug">
                Keravan Vuoden<br className="hidden sm:inline" /> Yrittaja 2024
              </span>
            </div>
            {/* Card 2 */}
            <div className="inline-flex items-center gap-2.5 px-4 py-2.5 bg-black/30 backdrop-blur-sm rounded-md flex-shrink-0">
              <Users className="w-4 h-4 text-white/70 flex-shrink-0" />
              <span className="text-xs font-medium text-white/90 leading-snug">
                Yli 35 vuotta<br className="hidden sm:inline" /> kokemusta
              </span>
            </div>
            {/* Card 3 */}
            <div className="inline-flex items-center gap-2.5 px-4 py-2.5 bg-black/30 backdrop-blur-sm rounded-md flex-shrink-0">
              <Star className="w-4 h-4 text-white/70 flex-shrink-0" />
              <div className="flex flex-col leading-snug">
                <span className="text-xs font-bold text-white">4,6 / 5 Google</span>
                <span className="text-[11px] text-white/60">127 arvostelua</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
