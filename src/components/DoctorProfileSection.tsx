import { ArrowRight, Phone } from 'lucide-react';
import { CLINIC_INFO, IMAGES } from '../data/clinicData';
import { useReveal } from '../hooks/useReveal';
import { ClinicImage } from './ClinicImage';

interface DoctorProfileSectionProps {
  onBookClick: () => void;
}

export function DoctorProfileSection({ onBookClick }: DoctorProfileSectionProps) {
  const imgReveal = useReveal<HTMLDivElement>();
  const textReveal = useReveal<HTMLDivElement>();

  return (
    <section
      aria-labelledby="doctor-heading"
      className="py-20 sm:py-24 lg:py-32 bg-white border-b border-[#E3E8EF]"
    >
      <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-stretch">
          {/* Editorial Photograph Placeholder (no invented portrait of real doctor) */}
          <div
            ref={imgReveal.ref}
            className={`lg:col-span-5 reveal reveal-left ${imgReveal.visible ? 'is-visible' : ''}`}
          >
            <div className="relative h-full min-h-[380px] sm:min-h-[460px] aspect-[3/4] lg:aspect-auto w-full overflow-hidden bg-[#EBF0F5]">
              <ClinicImage
                src={IMAGES.doctorOffice}
                alt="Placeholder consultation room image — replaceable with actual doctor photograph"
                className="w-full h-full object-cover"
                fallbackLabel={CLINIC_INFO.doctorName}
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#0E1F36]/70 via-transparent to-transparent"
              />
              <div className="absolute bottom-5 left-5 right-5 text-white">
                <p className="font-display text-sm font-semibold">{CLINIC_INFO.doctorName}</p>
                <p className="text-[11px] text-white/75 mt-0.5">
                  Representative image placeholder · Replaceable with clinic photograph
                </p>
              </div>
            </div>
          </div>

          {/* Editorial Doctor Details (strictly verified facts only) */}
          <div
            ref={textReveal.ref}
            className={`lg:col-span-7 flex flex-col justify-center reveal reveal-right ${
              textReveal.visible ? 'is-visible' : ''
            }`}
          >
            <p className="font-display text-xs font-bold tracking-[0.14em] text-[#0B6B8A] uppercase">
              Associated Doctor
            </p>

            <h2
              id="doctor-heading"
              className="font-display text-[clamp(2rem,3.4vw,3.1rem)] font-bold text-[#0E1F36] leading-[1.1] tracking-[-0.02em] mt-3"
            >
              Meet {CLINIC_INFO.doctorName}
            </h2>

            <p className="font-display text-lg font-medium text-[#0B6B8A] mt-4">
              {CLINIC_INFO.medicalCategory} associated with {CLINIC_INFO.name}.
            </p>

            <div className="mt-6 space-y-4 text-[16px] leading-[1.72] text-[#48586B] max-w-[56ch]">
              <p>
                Patients seeking women&apos;s healthcare, gynaecological consultation, or
                pregnancy-related guidance can connect with the clinic to enquire about consulting{' '}
                <strong className="text-[#0E1F36] font-semibold">{CLINIC_INFO.doctorName}</strong>{' '}
                at Jivantika Diagnostic Clinic, Mukundapur.
              </p>
              <p className="text-sm text-[#657589]">
                Please call the clinic directly to confirm consultation schedules and appointment
                availability.
              </p>
            </div>

            {/* Clean factual metadata table */}
            <dl className="mt-8 border-t border-[#DCE3EC] divide-y divide-[#DCE3EC] max-w-[540px]">
              <div className="py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                <dt className="text-xs font-display font-semibold tracking-[0.08em] text-[#657589] uppercase">
                  Doctor Name
                </dt>
                <dd className="font-display font-semibold text-[#0E1F36]">
                  {CLINIC_INFO.doctorName}
                </dd>
              </div>
              <div className="py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                <dt className="text-xs font-display font-semibold tracking-[0.08em] text-[#657589] uppercase">
                  Medical Category
                </dt>
                <dd className="font-display font-semibold text-[#0E1F36]">
                  {CLINIC_INFO.medicalCategory}
                </dd>
              </div>
              <div className="py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                <dt className="text-xs font-display font-semibold tracking-[0.08em] text-[#657589] uppercase">
                  Clinic
                </dt>
                <dd className="font-display font-semibold text-[#0E1F36]">{CLINIC_INFO.name}</dd>
              </div>
            </dl>

            <div className="mt-9 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={onBookClick}
                className="btn-classic inline-flex items-center gap-2.5 bg-[#0B6B8A] hover:bg-[#08526B] text-white px-7 py-3.5 text-[13px] font-display font-bold tracking-[0.06em] whitespace-nowrap cursor-pointer"
              >
                <span>REQUEST CONSULTATION</span>
                <ArrowRight className="w-4 h-4" />
              </button>
              <a
                href={CLINIC_INFO.phoneHref}
                className="btn-classic inline-flex items-center gap-2 border border-[#DCE3EC] hover:border-[#0E1F36] text-[#0E1F36] px-6 py-3.5 text-[13px] font-display font-semibold tracking-[0.04em] whitespace-nowrap tabular-nums"
              >
                <Phone className="w-4 h-4 text-[#0B6B8A]" />
                <span>{CLINIC_INFO.phoneDisplay}</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
