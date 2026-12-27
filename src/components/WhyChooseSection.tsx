import { Building2, Heart, MapPin, Star } from 'lucide-react';
import { CLINIC_INFO } from '../data/clinicData';
import { useReveal } from '../hooks/useReveal';

const FEATURES = [
  {
    number: '01',
    title: "Women's Healthcare Focus",
    description:
      'A clinic listed under the obstetrician-gynecologist category, associated with Dr. Swagatika Panda Pal.',
    detail: 'Obstetrician-Gynecologist · Mukundapur',
    icon: Heart,
  },
  {
    number: '02',
    title: 'Diagnostic Convenience',
    description:
      "The clinic's patient feedback mentions diagnostic tests being completed at the same location, saving patients extra travel.",
    detail: 'TVS · Pap Smear · Diagnostic Enquiries',
    icon: Building2,
  },
  {
    number: '03',
    title: 'Patient Feedback',
    description:
      'Rated 4.8 out of 5 on Google based on 95 patient reviews reflecting experiences with consultation and clinic care.',
    detail: '4.8 / 5 · 95 Google Reviews',
    icon: Star,
  },
  {
    number: '04',
    title: 'Convenient Location',
    description:
      'Situated on the Ground Floor at 23A, Purbalok Main Road, Mukundapur, Kolkata — accessible from nearby areas.',
    detail: 'Plus Code: FCW2+M2 Kolkata',
    icon: MapPin,
  },
];

export function WhyChooseSection() {
  const headerReveal = useReveal<HTMLDivElement>();
  const listReveal = useReveal<HTMLDivElement>(0.1);

  return (
    <section
      aria-labelledby="why-choose-heading"
      className="py-20 sm:py-24 lg:py-32 bg-[#F4F6F9] border-b border-[#E3E8EF]"
    >
      <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Sticky Editorial Left Heading */}
          <div
            ref={headerReveal.ref}
            className={`lg:col-span-5 lg:sticky lg:top-28 reveal reveal-left ${
              headerReveal.visible ? 'is-visible' : ''
            }`}
          >
            <p className="font-display text-xs font-bold tracking-[0.14em] text-[#0B6B8A] uppercase">
              Why Choose Jivantika
            </p>
            <h2
              id="why-choose-heading"
              className="font-display text-[clamp(2rem,3.4vw,3rem)] font-bold text-[#0E1F36] leading-[1.12] tracking-[-0.02em] mt-3"
            >
              Healthcare That Puts Patients First
            </h2>
            <p className="mt-5 text-[16px] leading-[1.7] text-[#48586B] max-w-[44ch]">
              Grounded in verified listing facts and patient feedback, Jivantika Diagnostic Clinic
              offers an accessible, respectful setting for women&apos;s healthcare enquiries in
              Kolkata.
            </p>

            {/* Inclusive Listing Attributes */}
            <div className="mt-8 pt-6 border-t border-[#DCE3EC]">
              <p className="font-display text-xs font-bold tracking-[0.1em] text-[#0E1F36] uppercase">
                Welcoming &amp; Inclusive Space
              </p>
              <p className="mt-2.5 text-sm leading-[1.68] text-[#48586B]">
                Listed on Google as a <strong className="text-[#0E1F36]">women-owned</strong> and{' '}
                <strong className="text-[#0E1F36]">LGBTQ+ friendly</strong> clinic with an online
                booking option listed.
              </p>
              <p className="mt-4 text-xs text-[#657589] tabular-nums">
                {CLINIC_INFO.addressShort}
              </p>
            </div>
          </div>

          {/* Alternating / Stacked Architectural Feature List */}
          <div
            ref={listReveal.ref}
            className={`lg:col-span-7 divide-y divide-[#DCE3EC] border-t border-b border-[#DCE3EC] reveal reveal-right ${
              listReveal.visible ? 'is-visible' : ''
            }`}
          >
            {FEATURES.map((feature) => {
              const Icon = feature.icon;
              return (
                <div
                  key={feature.number}
                  className="group py-8 sm:py-10 flex flex-col sm:flex-row sm:items-start gap-5 sm:gap-8 transition-colors hover:bg-white/70 sm:px-6 -mx-2 sm:-mx-6 px-2"
                >
                  <div className="flex items-center gap-4 shrink-0 sm:w-20">
                    <span className="font-display text-sm font-bold text-[#0B6B8A] tabular-nums">
                      {feature.number}.
                    </span>
                    <Icon
                      className="w-5 h-5 text-[#0E1F36] group-hover:text-[#0B6B8A] transition-colors"
                      strokeWidth={1.75}
                    />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-display text-xl sm:text-[23px] font-bold text-[#0E1F36] tracking-[-0.015em]">
                      {feature.title}
                    </h3>
                    <p className="mt-2.5 text-[15px] leading-[1.7] text-[#48586B] max-w-[54ch]">
                      {feature.description}
                    </p>
                    <p className="mt-3 text-xs font-display font-semibold text-[#657589] tracking-[0.04em]">
                      {feature.detail}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
