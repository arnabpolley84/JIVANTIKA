import { ArrowRight, MapPin, Star } from 'lucide-react';
import { CLINIC_INFO, IMAGES } from '../data/clinicData';
import { useCountUp, useReveal } from '../hooks/useReveal';
import { ClinicImage } from './ClinicImage';

interface AboutSectionProps {
  onContactClick: () => void;
}

export function AboutSection({ onContactClick }: AboutSectionProps) {
  const leftReveal = useReveal<HTMLDivElement>();
  const rightReveal = useReveal<HTMLDivElement>();
  const ratingCount = useCountUp(CLINIC_INFO.rating, 1, 1100);
  const reviewCount = useCountUp(CLINIC_INFO.reviewCount, 0, 1250);

  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="relative py-20 sm:py-24 lg:py-32 bg-white overflow-hidden"
    >
      <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-stretch">
          {/* Editorial Media Column */}
          <div
            ref={leftReveal.ref}
            className={`lg:col-span-6 relative reveal reveal-left ${
              leftReveal.visible ? 'is-visible' : ''
            }`}
          >
            <div className="relative h-full min-h-[360px] sm:min-h-[460px] lg:min-h-[540px] flex flex-col">
              <div className="relative flex-1 overflow-hidden bg-[#EBF0F5]">
                <ClinicImage
                  src={IMAGES.heroSlide3}
                  alt="Representative clinic corridor and reception interior"
                  className="w-full h-full object-cover transition-transform duration-700 hover:scale-[1.03]"
                  fallbackLabel={CLINIC_INFO.name}
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#0E1F36]/55 via-transparent to-transparent"
                />
                <p className="absolute bottom-4 left-4 right-4 text-[11px] text-white/85">
                  Representative healthcare interior · Actual clinic located on Ground Floor, 23A Purbalok Main Rd
                </p>
              </div>

              {/* Clean architectural metric strip directly anchored below media (single-level) */}
              <div className="grid grid-cols-2 bg-[#0E1F36] text-white divide-x divide-white/12">
                <div className="px-6 py-6">
                  <div className="flex items-center gap-1.5 text-[#F2B84B] mb-1.5" aria-hidden="true">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star key={i} className="w-3.5 h-3.5 fill-current" />
                    ))}
                  </div>
                  <p className="font-display text-3xl sm:text-4xl font-bold tracking-tight tabular-nums leading-none">
                    <span ref={ratingCount.ref}>{ratingCount.display}</span>
                    <span className="text-lg font-medium text-white/60"> / 5</span>
                  </p>
                  <p className="text-xs text-white/70 mt-2">Google Rating</p>
                </div>
                <div className="px-6 py-6 flex flex-col justify-end">
                  <p className="font-display text-3xl sm:text-4xl font-bold tracking-tight tabular-nums leading-none">
                    <span ref={reviewCount.ref}>{reviewCount.display}</span>
                  </p>
                  <p className="text-xs text-white/70 mt-2">Verified Google Reviews</p>
                </div>
              </div>
            </div>
          </div>

          {/* Editorial Content Column */}
          <div
            ref={rightReveal.ref}
            className={`lg:col-span-6 flex flex-col justify-center reveal reveal-right ${
              rightReveal.visible ? 'is-visible' : ''
            }`}
          >
            <p className="font-display text-xs font-bold tracking-[0.14em] text-[#0B6B8A] uppercase">
              About The Clinic
            </p>
            <p className="font-bengali text-[15px] text-[#48586B] mt-2">
              {CLINIC_INFO.bengaliName}
            </p>

            <h2
              id="about-heading"
              className="font-display text-[clamp(2rem,3.4vw,3rem)] font-bold text-[#0E1F36] leading-[1.12] tracking-[-0.02em] mt-3"
            >
              Welcome to Jivantika Diagnostic Clinic
            </h2>

            <p className="font-display text-lg font-medium text-[#0B6B8A] mt-4">
              Women&apos;s Healthcare with a Patient-First Approach
            </p>

            <div className="mt-6 space-y-4 text-[16px] leading-[1.72] text-[#48586B] max-w-[60ch]">
              <p>
                Jivantika Diagnostic Clinic is a healthcare and diagnostic centre located at
                Purbalok, Mukundapur, Kolkata. Associated with{' '}
                <strong className="text-[#0E1F36] font-semibold">{CLINIC_INFO.doctorName}</strong>,
                the clinic focuses on women&apos;s healthcare and gynaecological consultation.
              </p>
              <p>
                With diagnostic services and consultation facilities listed by the clinic, Jivantika
                aims to provide patients with a convenient point of access for healthcare-related
                enquiries.
              </p>
            </div>

            {/* Clean unboxed clinic attributes */}
            <div className="mt-8 pt-6 border-t border-[#DCE3EC] grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm text-[#152233]">
              <div className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-[#0B6B8A] shrink-0 mt-1" />
                <div>
                  <p className="font-display font-semibold text-[#0E1F36]">Mukundapur, Kolkata</p>
                  <p className="text-[#48586B] text-[13px] mt-0.5 leading-relaxed">
                    Ground Floor, 23A, Purbalok Main Rd, Kolkata 700099
                  </p>
                </div>
              </div>
              <div>
                <p className="font-display font-semibold text-[#0E1F36]">Listed Clinic Profile</p>
                <p className="text-[#48586B] text-[13px] mt-0.5 leading-relaxed">
                  Women-owned · LGBTQ+ friendly · Online booking option listed
                </p>
              </div>
            </div>

            <div className="mt-9 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={onContactClick}
                className="btn-classic inline-flex items-center gap-2.5 bg-[#0E1F36] hover:bg-[#0B6B8A] text-white px-7 py-3.5 text-[13px] font-display font-bold tracking-[0.06em] whitespace-nowrap cursor-pointer"
              >
                <span>CONTACT THE CLINIC</span>
                <ArrowRight className="w-4 h-4" />
              </button>
              <a
                href={CLINIC_INFO.phoneHref}
                className="font-display text-sm font-semibold text-[#0E1F36] hover:text-[#0B6B8A] transition-colors underline underline-offset-4 decoration-[#DCE3EC] hover:decoration-[#0B6B8A] tabular-nums"
              >
                {CLINIC_INFO.phoneDisplay}
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
