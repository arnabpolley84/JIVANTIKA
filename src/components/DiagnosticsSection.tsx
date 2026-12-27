import { ArrowRight, Phone } from 'lucide-react';
import { CLINIC_INFO, IMAGES, isOfferActive, PROMO_OFFER } from '../data/clinicData';
import { useReveal } from '../hooks/useReveal';
import { ClinicImage } from './ClinicImage';

interface DiagnosticsSectionProps {
  onEnquireDiagnostics: (note?: string) => void;
}

export function DiagnosticsSection({ onEnquireDiagnostics }: DiagnosticsSectionProps) {
  const headerReveal = useReveal<HTMLDivElement>();
  const card1Reveal = useReveal<HTMLDivElement>();
  const card2Reveal = useReveal<HTMLDivElement>();
  const offerLive = isOfferActive();

  return (
    <section
      id="diagnostics"
      aria-labelledby="diagnostics-heading"
      className="py-20 sm:py-24 lg:py-32 bg-white"
    >
      <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8">
        <div
          ref={headerReveal.ref}
          className={`flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14 lg:mb-16 reveal ${
            headerReveal.visible ? 'is-visible' : ''
          }`}
        >
          <div className="max-w-2xl">
            <p className="font-display text-xs font-bold tracking-[0.14em] text-[#0B6B8A] uppercase">
              Listed Diagnostic Focus
            </p>
            <h2
              id="diagnostics-heading"
              className="font-display text-[clamp(2rem,3.4vw,3rem)] font-bold text-[#0E1F36] leading-[1.12] tracking-[-0.02em] mt-3"
            >
              Diagnostic Services
            </h2>
          </div>
          <p className="text-[15px] leading-[1.68] text-[#48586B] max-w-[44ch]">
            Diagnostic services highlighted in the clinic&apos;s owner announcement. Please contact
            the clinic directly to confirm scheduling and any additional test enquiries.
          </p>
        </div>

        {/* Two prominent editorial service showcases */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-10">
          {/* Service Card 1: TVS */}
          <article
            ref={card1Reveal.ref}
            className={`group flex flex-col border border-[#DCE3EC] bg-white overflow-hidden reveal reveal-left ${
              card1Reveal.visible ? 'is-visible' : ''
            }`}
          >
            <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#EBF0F5]">
              <ClinicImage
                src={IMAGES.tvsDiagnostic}
                alt="Representative diagnostic imaging suite for TVS enquiries"
                className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                fallbackLabel="TVS – Transvaginal Sonography"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#0E1F36]/55 via-transparent to-transparent"
              />
              <p className="absolute bottom-4 left-5 right-5 text-[11px] text-white/85">
                Representative diagnostic room imagery
              </p>
            </div>

            <div className="flex-1 p-7 sm:p-9 flex flex-col justify-between">
              <div>
                <div className="flex flex-wrap items-center gap-2 text-xs font-display font-semibold text-[#657589] tracking-[0.06em]">
                  <span className="text-[#0B6B8A]">01.</span>
                  <span>DIAGNOSTIC SERVICE</span>
                  {offerLive && (
                    <>
                      <span aria-hidden="true">·</span>
                      <span className="text-[#B44560] font-bold">
                        {PROMO_OFFER.discountLabel} till 31 Dec 2026
                      </span>
                    </>
                  )}
                </div>

                <h3 className="font-display text-2xl sm:text-[28px] font-bold text-[#0E1F36] tracking-[-0.015em] mt-3">
                  TVS – Transvaginal Sonography
                </h3>

                <p className="mt-3 text-[15px] leading-[1.7] text-[#48586B] max-w-[48ch]">
                  Explore TVS-related diagnostic services at Jivantika Diagnostic Clinic. Contact
                  the reception team for appointment slots and preparation guidance.
                </p>
              </div>

              <div className="mt-8 pt-6 border-t border-[#EBF0F5] flex flex-wrap items-center justify-between gap-4">
                <button
                  type="button"
                  onClick={() =>
                    onEnquireDiagnostics('Enquiry regarding TVS (Transvaginal Sonography).')
                  }
                  className="btn-classic inline-flex items-center gap-2 bg-[#0E1F36] hover:bg-[#0B6B8A] text-white px-6 py-3 text-[12px] font-display font-bold tracking-[0.07em] whitespace-nowrap cursor-pointer"
                >
                  <span>ENQUIRE ABOUT TVS</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
                <a
                  href={CLINIC_INFO.phoneHref}
                  className="inline-flex items-center gap-1.5 text-xs font-display font-semibold text-[#48586B] hover:text-[#0B6B8A] transition-colors tabular-nums"
                >
                  <Phone className="w-3.5 h-3.5" />
                  <span>{CLINIC_INFO.phoneDisplay}</span>
                </a>
              </div>
            </div>
          </article>

          {/* Service Card 2: Pap Smear */}
          <article
            ref={card2Reveal.ref}
            className={`group flex flex-col border border-[#DCE3EC] bg-white overflow-hidden reveal reveal-right ${
              card2Reveal.visible ? 'is-visible' : ''
            }`}
          >
            <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#EBF0F5]">
              <ClinicImage
                src={IMAGES.papSmearWellness}
                alt="Representative serene preventive women's healthcare imagery"
                className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                fallbackLabel="Pap Smear Screening"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#0E1F36]/55 via-transparent to-transparent"
              />
              <p className="absolute bottom-4 left-5 right-5 text-[11px] text-white/85">
                Representative preventive care imagery
              </p>
            </div>

            <div className="flex-1 p-7 sm:p-9 flex flex-col justify-between">
              <div>
                <div className="flex flex-wrap items-center gap-2 text-xs font-display font-semibold text-[#657589] tracking-[0.06em]">
                  <span className="text-[#0B6B8A]">02.</span>
                  <span>PREVENTIVE SCREENING</span>
                  {offerLive && (
                    <>
                      <span aria-hidden="true">·</span>
                      <span className="text-[#B44560] font-bold">
                        {PROMO_OFFER.discountLabel} till 31 Dec 2026
                      </span>
                    </>
                  )}
                </div>

                <h3 className="font-display text-2xl sm:text-[28px] font-bold text-[#0E1F36] tracking-[-0.015em] mt-3">
                  Pap Smear
                </h3>

                <p className="mt-3 text-[15px] leading-[1.7] text-[#48586B] max-w-[48ch]">
                  Explore Pap Smear screening-related services at Jivantika Diagnostic Clinic.
                  Reach out to the clinic for availability and consultation coordination.
                </p>
              </div>

              <div className="mt-8 pt-6 border-t border-[#EBF0F5] flex flex-wrap items-center justify-between gap-4">
                <button
                  type="button"
                  onClick={() =>
                    onEnquireDiagnostics('Enquiry regarding Pap Smear screening.')
                  }
                  className="btn-classic inline-flex items-center gap-2 bg-[#0E1F36] hover:bg-[#0B6B8A] text-white px-6 py-3 text-[12px] font-display font-bold tracking-[0.07em] whitespace-nowrap cursor-pointer"
                >
                  <span>ENQUIRE ABOUT PAP SMEAR</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
                <a
                  href={CLINIC_INFO.phoneHref}
                  className="inline-flex items-center gap-1.5 text-xs font-display font-semibold text-[#48586B] hover:text-[#0B6B8A] transition-colors tabular-nums"
                >
                  <Phone className="w-3.5 h-3.5" />
                  <span>{CLINIC_INFO.phoneDisplay}</span>
                </a>
              </div>
            </div>
          </article>
        </div>

        {/* General diagnostic enquiry strip (no unverified tests claimed) */}
        <div className="mt-10 p-7 sm:p-9 bg-[#F4F6F9] border border-[#DCE3EC] flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="max-w-2xl">
            <h3 className="font-display text-lg sm:text-xl font-bold text-[#0E1F36]">
              Have a General Diagnostic Enquiry?
            </h3>
            <p className="text-sm sm:text-[15px] text-[#48586B] mt-1.5 leading-relaxed">
              Availability of individual diagnostic tests varies — please call or send an enquiry
              so the clinic team can confirm what is currently scheduled at Mukundapur.
            </p>
          </div>
          <button
            type="button"
            onClick={() =>
              onEnquireDiagnostics('General diagnostic enquiry to confirm availability.')
            }
            className="btn-classic inline-flex items-center justify-center gap-2 border border-[#0E1F36] text-[#0E1F36] hover:bg-[#0E1F36] hover:text-white px-6 py-3 text-[12px] font-display font-bold tracking-[0.07em] whitespace-nowrap shrink-0 cursor-pointer"
          >
            <span>ASK THE CLINIC</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </section>
  );
}
