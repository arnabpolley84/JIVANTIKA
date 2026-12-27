import { ArrowRight, Navigation, Phone } from 'lucide-react';
import { CLINIC_INFO, IMAGES } from '../data/clinicData';
import { useReveal } from '../hooks/useReveal';
import { ClinicImage } from './ClinicImage';

interface FinalCtaSectionProps {
  onBookClick: () => void;
}

export function FinalCtaSection({ onBookClick }: FinalCtaSectionProps) {
  const reveal = useReveal<HTMLDivElement>(0.2);

  return (
    <section
      aria-labelledby="final-cta-heading"
      className="relative py-24 sm:py-28 lg:py-32 bg-[#0E1F36] text-white overflow-hidden"
    >
      <div aria-hidden="true" className="absolute inset-0">
        <ClinicImage
          src={IMAGES.heroSlide2}
          alt=""
          className="w-full h-full object-cover opacity-22"
          fallbackLabel=""
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#091525]/92 via-[#0E1F36]/86 to-[#0B6B8A]/55" />
      </div>

      <div
        ref={reveal.ref}
        className={`relative z-10 max-w-[1000px] mx-auto px-4 sm:px-6 lg:px-8 text-center reveal ${
          reveal.visible ? 'is-visible' : ''
        }`}
      >
        <p className="font-display text-xs font-bold tracking-[0.16em] text-[#7CC7DF] uppercase">
          {CLINIC_INFO.name}
        </p>

        <h2
          id="final-cta-heading"
          className="font-display text-[clamp(2.15rem,4.4vw,3.6rem)] font-bold leading-[1.08] tracking-[-0.025em] mt-4"
        >
          Your Health Deserves Thoughtful Care.
        </h2>

        <p className="mt-5 text-base sm:text-[18px] leading-[1.7] text-white/80 max-w-[54ch] mx-auto">
          Connect with Jivantika Diagnostic Clinic for women&apos;s healthcare, gynaecological
          consultation, and diagnostic enquiries.
        </p>

        <div className="mt-10 flex flex-wrap items-center justify-center gap-3.5 sm:gap-4">
          <button
            type="button"
            onClick={onBookClick}
            className="btn-classic inline-flex items-center justify-center gap-2.5 bg-white text-[#0E1F36] hover:bg-[#E2F1F6] px-7 py-4 text-[13px] font-display font-bold tracking-[0.06em] whitespace-nowrap cursor-pointer"
          >
            <span>BOOK AN APPOINTMENT</span>
            <ArrowRight className="w-4 h-4" />
          </button>
          <a
            href={CLINIC_INFO.phoneHref}
            className="btn-classic inline-flex items-center justify-center gap-2.5 bg-[#0B6B8A] hover:bg-[#0D82A8] text-white px-7 py-4 text-[13px] font-display font-bold tracking-[0.06em] whitespace-nowrap"
          >
            <Phone className="w-4 h-4" />
            <span>CALL THE CLINIC</span>
          </a>
          <a
            href={CLINIC_INFO.googleMapsDirectionsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-classic inline-flex items-center justify-center gap-2.5 border border-white/35 hover:bg-white/10 text-white px-7 py-4 text-[13px] font-display font-semibold tracking-[0.06em] whitespace-nowrap"
          >
            <Navigation className="w-4 h-4" />
            <span>GET DIRECTIONS</span>
          </a>
        </div>
      </div>
    </section>
  );
}
