import { ArrowUpRight, Baby, HeartHandshake, ShieldCheck, Stethoscope } from 'lucide-react';
import { GYNAECOLOGY_BLOCKS } from '../data/clinicData';
import { useReveal } from '../hooks/useReveal';

interface GynaecologySectionProps {
  onEnquireType: (consultationType: string) => void;
}

const ICONS = [Stethoscope, Baby, HeartHandshake, ShieldCheck];

export function GynaecologySection({ onEnquireType }: GynaecologySectionProps) {
  const headerReveal = useReveal<HTMLDivElement>();
  const gridReveal = useReveal<HTMLDivElement>(0.1);

  return (
    <section
      id="gynaecology"
      aria-labelledby="gynaecology-heading"
      className="py-20 sm:py-24 lg:py-28 bg-[#F4F6F9] border-y border-[#E3E8EF]"
    >
      <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Editorial Section Header */}
        <div
          ref={headerReveal.ref}
          className={`flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-12 lg:pb-16 border-b border-[#DCE3EC] reveal ${
            headerReveal.visible ? 'is-visible' : ''
          }`}
        >
          <div className="max-w-2xl">
            <p className="font-display text-xs font-bold tracking-[0.14em] text-[#0B6B8A] uppercase">
              Obstetrician-Gynecologist Care
            </p>
            <h2
              id="gynaecology-heading"
              className="font-display text-[clamp(2rem,3.4vw,3rem)] font-bold text-[#0E1F36] leading-[1.12] tracking-[-0.02em] mt-3"
            >
              Women&apos;s Healthcare &amp; Gynaecology
            </h2>
          </div>
          <p className="text-[15px] leading-[1.68] text-[#48586B] max-w-[42ch]">
            Associated with Dr. Swagatika Panda Pal, offering thoughtful consultation pathways for
            women&apos;s health and diagnostic enquiries.
          </p>
        </div>

        {/* Asymmetric 2x2 Architectural Grid */}
        <div
          ref={gridReveal.ref}
          className={`grid grid-cols-1 md:grid-cols-2 gap-px bg-[#DCE3EC] mt-0 border-x border-b border-[#DCE3EC] reveal ${
            gridReveal.visible ? 'is-visible' : ''
          }`}
        >
          {GYNAECOLOGY_BLOCKS.map((block, index) => {
            const Icon = ICONS[index] ?? Stethoscope;
            return (
              <button
                key={block.number}
                type="button"
                onClick={() => onEnquireType(block.consultationType)}
                className="group relative bg-white hover:bg-[#0E1F36] p-8 sm:p-10 lg:p-12 text-left transition-colors duration-300 flex flex-col justify-between min-h-[260px] cursor-pointer focus-visible:z-10"
              >
                <div>
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex items-center gap-4">
                      <span className="font-display text-sm font-bold text-[#0B6B8A] group-hover:text-[#7CC7DF] tabular-nums transition-colors">
                        {block.number}.
                      </span>
                      <Icon
                        className="w-6 h-6 text-[#0E1F36] group-hover:text-white transition-colors"
                        strokeWidth={1.6}
                      />
                    </div>
                    <ArrowUpRight
                      className="w-5 h-5 text-[#657589] group-hover:text-[#7CC7DF] transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1 shrink-0"
                      strokeWidth={1.75}
                    />
                  </div>

                  <h3 className="font-display text-2xl sm:text-[26px] font-bold text-[#0E1F36] group-hover:text-white tracking-[-0.015em] mt-7 transition-colors">
                    {block.title}
                  </h3>

                  <p className="mt-3 text-[15px] leading-[1.68] text-[#48586B] group-hover:text-white/78 max-w-[46ch] transition-colors">
                    {block.description}
                  </p>
                </div>

                <div className="mt-8 pt-5 border-t border-[#EBF0F5] group-hover:border-white/15 flex items-center justify-between text-xs font-display font-bold tracking-[0.08em] text-[#0B6B8A] group-hover:text-[#7CC7DF] transition-colors">
                  <span>ENQUIRE ABOUT THIS</span>
                  <span className="text-[11px] font-medium tracking-normal text-[#657589] group-hover:text-white/55">
                    Selects consultation type
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
