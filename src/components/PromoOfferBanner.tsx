import { ArrowRight, Calendar, Phone } from 'lucide-react';
import {
  CLINIC_INFO,
  getOfferDaysRemaining,
  IMAGES,
  isOfferActive,
  PROMO_OFFER,
} from '../data/clinicData';
import { useReveal } from '../hooks/useReveal';
import { ClinicImage } from './ClinicImage';

interface PromoOfferBannerProps {
  onBookOffer: () => void;
}

export function PromoOfferBanner({ onBookOffer }: PromoOfferBannerProps) {
  const reveal = useReveal<HTMLDivElement>(0.15);

  // Strictly hide promotion after 31 December 2026
  if (!isOfferActive()) {
    return null;
  }

  const daysRemaining = getOfferDaysRemaining();

  return (
    <section
      aria-labelledby="promo-offer-heading"
      className="relative py-20 sm:py-24 lg:py-28 bg-[#0E1F36] text-white overflow-hidden"
    >
      {/* Subtle architectural background photo with deep scrim */}
      <div aria-hidden="true" className="absolute inset-0">
        <ClinicImage
          src={IMAGES.heroSlide1}
          alt=""
          className="w-full h-full object-cover opacity-20 scale-105"
          fallbackLabel=""
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#091525]/96 via-[#0E1F36]/90 to-[#1A1A2E]/88" />
        <div className="animate-ambient-drift absolute -bottom-24 right-10 w-[380px] h-[380px] rounded-full bg-[#B44560]/22 blur-[110px]" />
      </div>

      <div
        ref={reveal.ref}
        className={`relative z-10 max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 reveal ${
          reveal.visible ? 'is-visible' : ''
        }`}
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center border border-white/15 bg-white/[0.04] backdrop-blur-sm p-8 sm:p-12 lg:p-14">
          {/* Left: Offer Callout Figure */}
          <div className="lg:col-span-5 lg:border-r lg:border-white/15 lg:pr-10">
            <p className="font-display text-xs font-bold tracking-[0.14em] text-[#F19BB0] uppercase">
              Limited-Time Announcement
            </p>
            <div className="mt-4 flex items-baseline gap-3">
              <span className="font-display text-[clamp(3.25rem,6vw,5.25rem)] font-extrabold leading-none tracking-[-0.03em] text-white tabular-nums">
                {PROMO_OFFER.discountLabel}
              </span>
            </div>
            <p className="mt-4 text-sm sm:text-[15px] text-white/85 flex items-center gap-2">
              <Calendar className="w-4 h-4 text-[#F19BB0] shrink-0" />
              <span>
                Valid until <strong className="text-white">{PROMO_OFFER.validUntilDisplay}</strong>
                {daysRemaining !== null && (
                  <span className="text-[#F19BB0] ml-1.5 tabular-nums">
                    ({daysRemaining} {daysRemaining === 1 ? 'day' : 'days'} left)
                  </span>
                )}
              </span>
            </p>
            <p className="mt-2 text-xs text-white/55">
              Source: Clinic Google Business announcement dated 12 December 2026
            </p>
          </div>

          {/* Right: Heading, Applicable Services, Actions & Note */}
          <div className="lg:col-span-7">
            <h2
              id="promo-offer-heading"
              className="font-display text-[clamp(1.75rem,3vw,2.6rem)] font-bold leading-[1.15] tracking-[-0.02em] text-white"
            >
              {PROMO_OFFER.heading}
            </h2>

            <p className="mt-4 text-[16px] leading-[1.7] text-white/80 max-w-[54ch]">
              The clinic has announced a 25% discount on{' '}
              <strong className="text-white font-semibold">TVS (Transvaginal Sonography)</strong>{' '}
              and <strong className="text-white font-semibold">Pap Smear</strong> through{' '}
              {PROMO_OFFER.validUntilDisplay}.
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3.5 sm:gap-4">
              <a
                href={CLINIC_INFO.phoneHref}
                className="btn-classic inline-flex items-center justify-center gap-2.5 bg-[#B44560] hover:bg-[#94344C] text-white px-7 py-3.5 text-[13px] font-display font-bold tracking-[0.06em] whitespace-nowrap"
              >
                <Phone className="w-4 h-4" />
                <span>CALL NOW TO ENQUIRE</span>
              </a>
              <button
                type="button"
                onClick={onBookOffer}
                className="btn-classic inline-flex items-center justify-center gap-2.5 border border-white/35 bg-transparent hover:bg-white hover:text-[#0E1F36] text-white px-7 py-3.5 text-[13px] font-display font-semibold tracking-[0.06em] whitespace-nowrap cursor-pointer"
              >
                <span>BOOK AN APPOINTMENT</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>

            <p className="mt-6 text-[13px] text-white/65 border-t border-white/12 pt-4">
              {PROMO_OFFER.note}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
