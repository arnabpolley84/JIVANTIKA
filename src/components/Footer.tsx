import { ArrowUp, Navigation, Phone } from 'lucide-react';
import { CLINIC_INFO, NAV_LINKS } from '../data/clinicData';

export function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const scrollToSection = (href: string) => {
    const id = href.replace('#', '');
    const target = document.getElementById(id);
    if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#091525] text-white/80 border-t border-white/10">
      <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-12">
          {/* Column 1: Branding */}
          <div className="sm:col-span-2 lg:col-span-4">
            <p className="font-display text-2xl font-extrabold tracking-[0.12em] text-white leading-none">
              {CLINIC_INFO.shortWordmark}
            </p>
            <p className="font-display text-[11px] font-semibold tracking-[0.2em] text-[#7CC7DF] mt-2">
              DIAGNOSTIC CLINIC
            </p>
            <p className="font-bengali text-[15px] text-white/75 mt-3">
              {CLINIC_INFO.bengaliName}
            </p>
            <p className="text-sm leading-relaxed text-white/60 mt-4 max-w-[34ch]">
              Women&apos;s healthcare, gynaecological consultation, and diagnostic services in
              Purbalok, Mukundapur, Kolkata.
            </p>
            <p className="text-xs text-white/50 mt-4">
              Women-owned · LGBTQ+ friendly
            </p>
          </div>

          {/* Column 2: Quick Links */}
          <div className="lg:col-span-2">
            <h3 className="font-display text-xs font-bold tracking-[0.12em] text-white uppercase mb-5">
              Quick Links
            </h3>
            <ul className="space-y-2.5 text-sm">
              {NAV_LINKS.map((link) => (
                <li key={link.id}>
                  <a
                    href={link.href}
                    onClick={(e) => {
                      e.preventDefault();
                      scrollToSection(link.href);
                    }}
                    className="text-white/70 hover:text-[#7CC7DF] transition-colors"
                  >
                    {link.label.charAt(0) + link.label.slice(1).toLowerCase()}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Doctor & Contact */}
          <div className="lg:col-span-3">
            <h3 className="font-display text-xs font-bold tracking-[0.12em] text-white uppercase mb-5">
              Doctor &amp; Contact
            </h3>
            <p className="text-sm font-medium text-white">{CLINIC_INFO.doctorName}</p>
            <p className="text-xs text-white/60 mt-0.5">{CLINIC_INFO.medicalCategory}</p>

            <a
              href={CLINIC_INFO.phoneHref}
              className="mt-5 inline-flex items-center gap-2 font-display text-base font-bold text-[#7CC7DF] hover:text-white transition-colors tabular-nums"
            >
              <Phone className="w-4 h-4" />
              <span>{CLINIC_INFO.phoneDisplay}</span>
            </a>

            <p className="text-xs text-white/55 mt-3 leading-relaxed">
              Listed info: {CLINIC_INFO.openingInfo}. Please call to confirm consultation timings.
            </p>
          </div>

          {/* Column 4: Address & Directions */}
          <div className="lg:col-span-3">
            <h3 className="font-display text-xs font-bold tracking-[0.12em] text-white uppercase mb-5">
              Location
            </h3>
            <p className="text-sm leading-relaxed text-white/70">{CLINIC_INFO.addressShort}.</p>
            <p className="text-xs text-white/50 mt-2">Plus Code: {CLINIC_INFO.plusCode}</p>
            <a
              href={CLINIC_INFO.googleMapsDirectionsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 inline-flex items-center gap-2 text-xs font-display font-bold tracking-[0.08em] text-white hover:text-[#7CC7DF] transition-colors underline underline-offset-4 decoration-white/30 hover:decoration-[#7CC7DF]"
            >
              <Navigation className="w-3.5 h-3.5" />
              <span>GET DIRECTIONS</span>
            </a>
          </div>
        </div>
      </div>

      {/* Bottom Legal Bar */}
      <div className="border-t border-white/10">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-white/55 text-center sm:text-left">
            &copy; {currentYear} {CLINIC_INFO.name}. All rights reserved.
          </p>

          <button
            type="button"
            onClick={scrollToTop}
            aria-label="Back to top"
            className="inline-flex items-center gap-2 px-4 py-2 text-xs font-display font-semibold tracking-[0.08em] text-white/80 hover:text-white border border-white/20 hover:border-white/50 transition-colors cursor-pointer"
          >
            <span>BACK TO TOP</span>
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </footer>
  );
}
