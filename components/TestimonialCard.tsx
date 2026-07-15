import { Star } from "lucide-react";
import type { Testimonial } from "@/data/testimonials";

interface TestimonialCardProps {
  testimonial: Testimonial;
}

export function TestimonialCard({ testimonial }: TestimonialCardProps) {
  return (
    <div className="group bg-stone-100 rounded-2xl border border-stone-200/80 p-6 lg:p-7 h-full flex flex-col transition-all duration-300 hover:border-stone-300 hover:shadow-[0_4px_24px_rgba(0,0,0,0.06)]">
      {/* Top meta: source label + stars */}
      <div className="flex items-center justify-between mb-4">
        <span className="text-[10px] font-semibold tracking-[0.15em] uppercase text-stone-400">
          Google-arvostelu
        </span>
        <div className="flex items-center gap-0.5">
          {Array.from({ length: 5 }).map((_, i) => (
            <Star
              key={i}
              className="w-3 h-3 text-amber-600/70 fill-amber-600/70"
            />
          ))}
        </div>
      </div>

      {/* Quote — balanced weight, editorial feel */}
      <blockquote className="text-stone-700 leading-[1.7] flex-1 text-[15px]">
        &ldquo;{testimonial.text}&rdquo;
      </blockquote>

      {/* Red accent line */}
      <div className="mt-5 mb-3">
        <div className="w-8 h-px bg-red-700/60" />
      </div>

      {/* Author — simplified */}
      <div className="flex items-center gap-3">
        {/* Initials avatar */}
        <div className="w-9 h-9 rounded-full bg-stone-200 flex items-center justify-center flex-shrink-0">
          <span className="text-xs font-semibold text-stone-500">
            {testimonial.name.split(" ").map(n => n[0]).join("")}
          </span>
        </div>
        <div>
          <p className="text-sm font-semibold text-stone-900">
            {testimonial.name}
          </p>
          <p className="text-xs text-stone-400">
            Google-arvostelu
          </p>
        </div>
      </div>
    </div>
  );
}
