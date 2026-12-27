import { useCallback, useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, ExternalLink, Quote, Star } from 'lucide-react';
import { CLINIC_INFO, TESTIMONIALS } from '../data/clinicData';
import { useReveal } from '../hooks/useReveal';

const ROTATE_INTERVAL = 7000;

export function TestimonialsSection() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const touchStartX = useRef<number | null>(null);
  const sectionReveal = useReveal<HTMLDivElement>(0.15);

  const next = useCallback(() => {
    setActive((prev) => (prev + 1) % TESTIMONIALS.length);
  }, []);

  const prev = useCallback(() => {
    setActive((prev) => (prev - 1 + TESTIMONIALS.length) % TESTIMONIALS.length);
  }, []);

  useEffect(() => {
    if (paused) return;
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const timer = window.setInterval(next, ROTATE_INTERVAL);
    return () => window.clearInterval(timer);
  }, [paused, next]);

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null) return;
    const delta = touchStartX.current - e.changedTouches[0].clientX;
    if (Math.abs(delta) > 44) {
      if (delta > 0) next();
      else prev();
    }
    touchStartX.current = null;
  };

  const current = TESTIMONIALS[active];

  return (
    <section
      id="reviews"
      aria-labelledby="reviews-heading"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      className="relative py-24 sm:py-28 lg:py-36 bg-[#0E1F36] text-white overflow-hidden"
    >
      {/* Layered background depth inspired by Betheme Classic testimonial band */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[radial-gradient(circle_at_20%_25%,rgba(11,107,138,0.28),transparent_52%),radial-gradient(circle_at_85%_80%,rgba(22,48,82,0.7),transparent_55%)]"
      />
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/20 to-transparent"
      />

      <div
        ref={sectionReveal.ref}
        className={`relative z-10 max-w-[1060px] mx-auto px-4 sm:px-6 lg:px-8 reveal ${
          sectionReveal.visible ? 'is-visible' : ''
        }`}
      >
        {/* Rating Summary Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6 pb-10 border-b border-white/14">
          <div>
            <p className="font-display text-xs font-bold tracking-[0.14em] text-[#7CC7DF] uppercase">
              Patient Feedback
            </p>
            <h2
              id="reviews-heading"
              className="font-display text-[clamp(1.85rem,3vw,2.65rem)] font-bold tracking-[-0.02em] mt-2"
            >
              Google Reviews &amp; Testimonials
            </h2>
          </div>

          <div className="flex items-center gap-4 shrink-0">
            <div className="text-left sm:text-right">
              <div className="flex items-center sm:justify-end gap-1 text-[#F2B84B]" aria-label="Rated 4.8 out of 5 stars">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-current" />
                ))}
              </div>
              <p className="font-display text-xl font-bold tabular-nums mt-1">
                {CLINIC_INFO.rating.toFixed(1)} / 5
                <span className="text-sm font-normal text-white/65 ml-2">
                  ({CLINIC_INFO.reviewCount} Google Reviews)
                </span>
              </p>
            </div>
          </div>
        </div>

        {/* Active Carousel Quote */}
        <div className="py-12 sm:py-16 min-h-[290px] sm:min-h-[270px] flex flex-col justify-between">
          <div>
            <Quote
              className="w-10 h-10 text-[#7CC7DF]/60 mb-6"
              strokeWidth={1.5}
              aria-hidden="true"
            />
            <blockquote
              key={current.id}
              className="animate-hero-rise-1 font-display text-[clamp(1.2rem,2.45vw,1.8rem)] font-medium leading-[1.5] text-white/95 tracking-[-0.01em]"
            >
              &ldquo;{current.quote}&rdquo;
            </blockquote>
          </div>

          <div
            key={`author-${current.id}`}
            className="animate-hero-rise-2 mt-9 flex flex-wrap items-center justify-between gap-6"
          >
            <div>
              <div className="flex items-center gap-1 text-[#F2B84B] mb-2" aria-label={`${current.rating} out of 5 stars`}>
                {Array.from({ length: current.rating }).map((_, i) => (
                  <Star key={i} className="w-3.5 h-3.5 fill-current" />
                ))}
              </div>
              <p className="font-display text-lg font-bold text-white">{current.reviewer}</p>
              <p className="text-xs text-white/60 mt-0.5">
                {current.source} · {current.rating}/5 · Supplied excerpt
              </p>
            </div>

            {/* Navigation Arrows */}
            <div className="flex items-center gap-2.5">
              <button
                type="button"
                onClick={prev}
                aria-label="Previous review"
                className="w-11 h-11 inline-flex items-center justify-center border border-white/25 text-white hover:bg-white hover:text-[#0E1F36] transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                type="button"
                onClick={next}
                aria-label="Next review"
                className="w-11 h-11 inline-flex items-center justify-center border border-white/25 text-white hover:bg-white hover:text-[#0E1F36] transition-colors cursor-pointer"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>

        {/* Footer Controls: Dots + Read More Google Reviews */}
        <div className="pt-8 border-t border-white/14 flex flex-col sm:flex-row sm:items-center justify-between gap-5">
          <div className="flex items-center gap-3" role="tablist" aria-label="Select testimonial">
            {TESTIMONIALS.map((item, idx) => {
              const isActive = idx === active;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  aria-label={`View review by ${item.reviewer}`}
                  onClick={() => setActive(idx)}
                  className="py-2 cursor-pointer"
                >
                  <span
                    className={`block h-[3px] transition-all duration-300 ${
                      isActive ? 'w-10 bg-[#7CC7DF]' : 'w-5 bg-white/30 hover:bg-white/55'
                    }`}
                  />
                </button>
              );
            })}
            <span className="text-xs text-white/55 ml-2 tabular-nums">
              0{active + 1} / 0{TESTIMONIALS.length}
            </span>
          </div>

          <a
            href={CLINIC_INFO.googleReviewsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 font-display text-xs font-bold tracking-[0.08em] text-[#7CC7DF] hover:text-white transition-colors"
          >
            <span>READ MORE GOOGLE REVIEWS</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>
    </section>
  );
}
