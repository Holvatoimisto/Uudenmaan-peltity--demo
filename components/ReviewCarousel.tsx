import { useCallback, useEffect, useState } from "react";
import useEmblaCarousel from "embla-carousel-react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { TestimonialCard } from "./TestimonialCard";
import type { Testimonial } from "@/data/testimonials";

interface ReviewCarouselProps {
  testimonials: Testimonial[];
}

function getVisibleCount() {
  const w = window.innerWidth;
  if (w >= 1024) return 3;
  if (w >= 640) return 2;
  return 1;
}

export function ReviewCarousel({ testimonials }: ReviewCarouselProps) {
  const [visibleCount, setVisibleCount] = useState(getVisibleCount);

  const [emblaRef, emblaApi] = useEmblaCarousel({
    align: "start",
    containScroll: "trimSnaps",
    dragFree: false,
    loop: false,
    slidesToScroll: visibleCount,
  });

  const [selectedIndex, setSelectedIndex] = useState(0);
  const [canScrollPrev, setCanScrollPrev] = useState(false);
  const [canScrollNext, setCanScrollNext] = useState(true);

  const totalPages = Math.ceil(testimonials.length / visibleCount);
  const currentPage = Math.floor(selectedIndex / visibleCount);

  const scrollPrev = useCallback(() => emblaApi?.scrollPrev(), [emblaApi]);
  const scrollNext = useCallback(() => emblaApi?.scrollNext(), [emblaApi]);

  const onSelect = useCallback(() => {
    if (!emblaApi) return;
    setSelectedIndex(emblaApi.selectedScrollSnap());
    setCanScrollPrev(emblaApi.canScrollPrev());
    setCanScrollNext(emblaApi.canScrollNext());
  }, [emblaApi]);

  useEffect(() => {
    if (!emblaApi) return;
    emblaApi.on("select", onSelect);
    emblaApi.on("reInit", onSelect);
    onSelect();
    return () => {
      emblaApi.off("select", onSelect);
      emblaApi.off("reInit", onSelect);
    };
  }, [emblaApi, onSelect]);

  // Update visibleCount + reinit Embla on resize
  useEffect(() => {
    let timeoutId: ReturnType<typeof setTimeout>;
    const handleResize = () => {
      clearTimeout(timeoutId);
      timeoutId = setTimeout(() => {
        const newCount = getVisibleCount();
        setVisibleCount((prev) => {
          if (prev !== newCount) {
            // Reinitialize Embla with new slidesToScroll
            setTimeout(() => emblaApi?.reInit(), 0);
            return newCount;
          }
          return prev;
        });
      }, 150);
    };
    window.addEventListener("resize", handleResize);
    return () => {
      window.removeEventListener("resize", handleResize);
      clearTimeout(timeoutId);
    };
  }, [emblaApi]);

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "ArrowLeft") scrollPrev();
      if (e.key === "ArrowRight") scrollNext();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [scrollPrev, scrollNext]);

  return (
    <div className="relative">
      {/* Carousel viewport */}
      <div className="overflow-hidden" ref={emblaRef}>
        <div className="flex">
          {testimonials.map((t) => (
            <div
              key={t.id}
              className="flex-none w-full sm:w-1/2 lg:w-1/3 min-w-0 px-2.5"
            >
              <TestimonialCard testimonial={t} />
            </div>
          ))}
        </div>
      </div>

      {/* Navigation arrows */}
      <button
        onClick={scrollPrev}
        disabled={!canScrollPrev}
        aria-label="Edelliset arvostelut"
        className={`absolute left-0 top-1/2 -translate-y-1/2 -translate-x-3 lg:-translate-x-5 z-10
          w-9 h-9 lg:w-10 lg:h-10 rounded-full
          border border-stone-200 bg-white/80 backdrop-blur-sm
          flex items-center justify-center
          text-stone-500 hover:text-stone-800 hover:bg-white hover:border-stone-300
          transition-all duration-200
          disabled:opacity-0 disabled:pointer-events-none
          shadow-sm cursor-pointer`}
      >
        <ChevronLeft className="w-4 h-4" />
      </button>

      <button
        onClick={scrollNext}
        disabled={!canScrollNext}
        aria-label="Seuraavat arvostelut"
        className={`absolute right-0 top-1/2 -translate-y-1/2 translate-x-3 lg:translate-x-5 z-10
          w-9 h-9 lg:w-10 lg:h-10 rounded-full
          border border-stone-200 bg-white/80 backdrop-blur-sm
          flex items-center justify-center
          text-stone-500 hover:text-stone-800 hover:bg-white hover:border-stone-300
          transition-all duration-200
          disabled:opacity-0 disabled:pointer-events-none
          shadow-sm cursor-pointer`}
      >
        <ChevronRight className="w-4 h-4" />
      </button>

      {/* Page-based progress indicator */}
      {totalPages > 1 && (
        <div className="flex justify-center gap-2 mt-8">
          {Array.from({ length: totalPages }).map((_, i) => (
            <button
              key={i}
              onClick={() => emblaApi?.scrollTo(i * visibleCount)}
              aria-label={`Sivu ${i + 1}`}
              className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                i === currentPage
                  ? "bg-stone-700 w-5"
                  : "bg-stone-300 hover:bg-stone-400 w-2"
              }`}
            />
          ))}
        </div>
      )}
    </div>
  );
}
