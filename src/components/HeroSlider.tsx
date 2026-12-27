import { useCallback, useEffect, useRef, useState } from 'react';
import { ArrowRight, ChevronLeft, ChevronRight, Phone } from 'lucide-react';
import { CLINIC_INFO, HERO_SLIDES } from '../data/clinicData';
import { useHeroParallax } from '../hooks/useReveal';
import { ClinicImage } from './ClinicImage';

interface HeroSliderProps {
  onBookClick: () => void;
}

const SLIDE_DURATION = 6500;

export function HeroSlider({ onBookClick }: HeroSliderProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const touchStartX = useRef<number | null>(null);
  const parallaxY = useHeroParallax(56);

  const goTo = useCallback((idx: number) => {
    setActiveIndex((idx + HERO_SLIDES.length) % HERO_SLIDES.length);
  }, []);

  const nextSlide = useCallback(() => goTo(activeIndex + 1), [activeIndex, goTo]);
  const prevSlide = useCallback(() => goTo(activeIndex - 1), [activeIndex, goTo]);

  useEffect(() => {
    if (isPaused) return;
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % HERO_SLIDES.length);
    }, SLIDE_DURATION);

    return () => window.clearInterval(timer);
  }, [isPaused]);

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null) return;
    const diff = touchStartX.current - e.changedTouches[0].clientX;
    if (Math.abs(diff) > 48) {
      if (diff > 0) nextSlide();
      else prevSlide();
    }
    touchStartX.current = null;
  };

  const activeSlide = HERO_SLIDES[activeIndex];

  return (
    <section
      id="home"
      aria-label="Jivantika Diagnostic Clinic Hero"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      className="relative min-h-[640px] lg:min-h-[820px] h-[94svh] max-h-[960px] w-full overflow-hidden bg-[#0E1F36] text-white flex items-center"
    >
      {/* Background slides with smooth crossfade, Ken Burns zoom & parallax */}
      {HERO_SLIDES.map((slide, idx) => {
        const isActive = idx === activeIndex;
        return (
          <div
            key={slide.id}
            aria-hidden={!isActive}
            className={`absolute inset-0 transition-opacity duration-1000 ease-out ${
              isActive ? 'opacity-100 z-0' : 'opacity-0 z-0 pointer-events-none'
            }`}
            style={{
              transform: `translate3d(0, ${parallaxY}px, 0)`,
              willChange: 'transform',
            }}
          >
            <div className={`w-full h-[112%] -mt-[4%] ${isActive ? 'animate-ken-burns' : ''}`}>
              <ClinicImage
                src={slide.image}
                alt={slide.imageAlt}
                loading={idx === 0 ? 'eager' : 'lazy'}
                className="w-full h-full object-cover object-center"
                fallbackLabel={CLINIC_INFO.name}
              />
            </div>
          </div>
        );
      })}

      {/* Layered Betheme Classic-inspired deep navy architectural gradient overlays */}
      <div
        aria-hidden="true"
        className="absolute inset-0 z-[1] bg-gradient-to-r from-[#091525]/92 via-[#0E1F36]/72 to-[#0E1F36]/24"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 z-[1] bg-gradient-to-t from-[#091525]/82 via-transparent to-[#091525]/35"
      />

      {/* Subtle ambient geometric light accent */}
      <div
        aria-hidden="true"
        className="animate-ambient-drift absolute -top-24 -right-24 w-[480px] h-[480px] rounded-full bg-[#0B6B8A]/18 blur-[110px] z-[1] pointer-events-none"
      />
      <div
        aria-hidden="true"
        className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/25 to-transparent z-[2]"
      />

      {/* Main Content Container */}
      <div className="relative z-10 max-w-[1320px] w-full mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-24 lg:pt-28 lg:pb-24">
        <div className="max-w-[720px]">
          {/* Clinic Identity & Bengali script */}
          <div
            key={`eyebrow-${activeSlide.id}`}
            className="animate-hero-rise-1 mb-5 space-y-2"
          >
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs sm:text-[13px] font-display font-semibold tracking-[0.14em] text-[#7CC7DF]">
              <span>{CLINIC_INFO.name.toUpperCase()}</span>
              <span aria-hidden="true" className="text-white/40">
                ·
              </span>
              <span className="font-bengali tracking-normal font-medium text-white/85">
                {CLINIC_INFO.bengaliName}
              </span>
            </div>
            <p className="text-xs sm:text-[13px] text-white/75 tracking-wide">
              {activeSlide.eyebrow}
            </p>
          </div>

          {/* Expressive Animated Slide Headline */}
          <h1
            key={`title-${activeSlide.id}`}
            className="animate-hero-rise-2 font-display text-[clamp(2.25rem,5.2vw,4.35rem)] font-bold leading-[1.06] tracking-[-0.025em] text-white max-w-[16ch]"
          >
            {activeSlide.headline}
          </h1>

          {/* Supporting Slide Description */}
          <p
            key={`desc-${activeSlide.id}`}
            className="animate-hero-rise-3 mt-5 sm:mt-6 text-base sm:text-[18px] leading-[1.68] text-white/84 max-w-[56ch]"
          >
            {activeSlide.description}
          </p>

          {/* Action Buttons */}
          <div
            key={`cta-${activeSlide.id}`}
            className="animate-hero-rise-4 mt-8 sm:mt-9 flex flex-wrap items-center gap-3.5 sm:gap-4"
          >
            <button
              type="button"
              onClick={onBookClick}
              className="btn-classic inline-flex items-center justify-center gap-2.5 bg-[#0B6B8A] hover:bg-[#0D82A8] text-white px-7 py-4 text-[13px] font-display font-bold tracking-[0.06em] whitespace-nowrap cursor-pointer shadow-[0_12px_32px_rgba(11,107,138,0.34)]"
            >
              <span>BOOK AN APPOINTMENT</span>
              <ArrowRight className="w-4 h-4" />
            </button>
            <a
              href={CLINIC_INFO.phoneHref}
              className="btn-classic inline-flex items-center justify-center gap-2.5 bg-white/10 hover:bg-white hover:text-[#0E1F36] border border-white/35 text-white px-6 py-4 text-[13px] font-display font-semibold tracking-[0.05em] whitespace-nowrap backdrop-blur-sm tabular-nums"
            >
              <Phone className="w-4 h-4" />
              <span>Call {CLINIC_INFO.phoneDisplay}</span>
            </a>
          </div>

          {/* Unboxed factual sub-line */}
          <div className="mt-9 pt-6 border-t border-white/15 flex flex-wrap items-center gap-x-5 gap-y-2 text-[13px] text-white/75">
            <span>
              <strong className="text-white font-semibold tabular-nums">
                {CLINIC_INFO.rating.toFixed(1)} / 5
              </strong>{' '}
              Google Rating ({CLINIC_INFO.reviewCount} Reviews)
            </span>
            <span aria-hidden="true" className="text-white/30">
              ·
            </span>
            <span>{CLINIC_INFO.medicalCategory}</span>
            <span aria-hidden="true" className="text-white/30 hidden sm:inline">
              ·
            </span>
            <span className="hidden sm:inline">{CLINIC_INFO.openingInfo}</span>
          </div>
        </div>
      </div>

      {/* Bottom Slider Controls: Pagination Bars & Prev/Next Arrows */}
      <div className="absolute bottom-6 sm:bottom-8 inset-x-0 z-10">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 flex items-end justify-between gap-4">
          <div className="flex items-center gap-3 sm:gap-4" role="tablist" aria-label="Hero slides">
            {HERO_SLIDES.map((slide, idx) => {
              const isActive = idx === activeIndex;
              return (
                <button
                  key={slide.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  aria-label={`Show slide ${idx + 1}: ${slide.headline}`}
                  onClick={() => goTo(idx)}
                  className="group flex flex-col gap-2 py-2 cursor-pointer text-left focus-visible:outline-white"
                >
                  <span
                    className={`font-display text-[11px] font-semibold tracking-[0.1em] tabular-nums transition-colors ${
                      isActive ? 'text-white' : 'text-white/45 group-hover:text-white/75'
                    }`}
                  >
                    0{idx + 1}
                  </span>
                  <span className="relative block w-12 sm:w-20 h-[2px] bg-white/25 overflow-hidden">
                    {isActive && (
                      <span
                        key={`${slide.id}-${isPaused ? 'paused' : 'play'}`}
                        className={`block h-full w-full bg-[#7CC7DF] ${
                          isPaused ? '' : 'animate-hero-progress'
                        }`}
                        style={{ '--slide-duration': `${SLIDE_DURATION}ms` } as React.CSSProperties}
                      />
                    )}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <span className="hidden md:inline text-[11px] text-white/55 mr-3">
              {activeSlide.imageNote}
            </span>
            <button
              type="button"
              onClick={prevSlide}
              aria-label="Previous slide"
              className="w-11 h-11 inline-flex items-center justify-center border border-white/25 bg-[#091525]/35 hover:bg-white hover:text-[#0E1F36] text-white transition-colors cursor-pointer backdrop-blur-sm"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              type="button"
              onClick={nextSlide}
              aria-label="Next slide"
              className="w-11 h-11 inline-flex items-center justify-center border border-white/25 bg-[#091525]/35 hover:bg-white hover:text-[#0E1F36] text-white transition-colors cursor-pointer backdrop-blur-sm"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
