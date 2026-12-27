import { useState } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  Clock,
  MapPin,
  Navigation,
  Phone,
  Stethoscope,
} from 'lucide-react';
import { CLINIC_INFO } from '../data/clinicData';
import { useReveal } from '../hooks/useReveal';

export function ContactSection() {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [note, setNote] = useState('');
  const [error, setError] = useState('');
  const [sent, setSent] = useState(false);

  const infoReveal = useReveal<HTMLDivElement>();
  const mapReveal = useReveal<HTMLDivElement>();

  const handleQuickEnquiry = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || phone.replace(/\D/g, '').length < 10 || !note.trim()) {
      setError('Please enter your name, a valid phone number, and your message.');
      return;
    }
    setError('');
    setSent(true);
  };

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="py-20 sm:py-24 lg:py-32 bg-white"
    >
      <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-14">
          <p className="font-display text-xs font-bold tracking-[0.14em] text-[#0B6B8A] uppercase">
            Location &amp; Contact
          </p>
          <h2
            id="contact-heading"
            className="font-display text-[clamp(2rem,3.4vw,3rem)] font-bold text-[#0E1F36] leading-[1.12] tracking-[-0.02em] mt-3"
          >
            Visit Jivantika Diagnostic Clinic
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          {/* Left: Structured Contact Details + Quick Contact Enquiry */}
          <div
            ref={infoReveal.ref}
            className={`lg:col-span-5 flex flex-col justify-between gap-8 reveal reveal-left ${
              infoReveal.visible ? 'is-visible' : ''
            }`}
          >
            <div className="divide-y divide-[#DCE3EC] border-t border-b border-[#DCE3EC]">
              <div className="py-5 flex items-start gap-4">
                <Stethoscope className="w-5 h-5 text-[#0B6B8A] shrink-0 mt-0.5" />
                <div>
                  <p className="font-display font-bold text-[#0E1F36]">{CLINIC_INFO.name}</p>
                  <p className="font-bengali text-sm text-[#48586B] mt-0.5">
                    {CLINIC_INFO.bengaliName}
                  </p>
                  <p className="text-sm text-[#48586B] mt-1">
                    Associated Doctor: {CLINIC_INFO.doctorName} ({CLINIC_INFO.medicalCategory})
                  </p>
                </div>
              </div>

              <div className="py-5 flex items-start gap-4">
                <MapPin className="w-5 h-5 text-[#0B6B8A] shrink-0 mt-0.5" />
                <div>
                  <p className="font-display text-xs font-bold tracking-[0.08em] text-[#657589] uppercase">
                    Address
                  </p>
                  <p className="text-[15px] text-[#0E1F36] leading-relaxed mt-1">
                    {CLINIC_INFO.addressFull}
                  </p>
                  <p className="text-xs text-[#657589] mt-1.5">
                    Google Plus Code: <span className="font-medium text-[#48586B]">{CLINIC_INFO.plusCode}</span>
                  </p>
                </div>
              </div>

              <div className="py-5 flex items-start gap-4">
                <Phone className="w-5 h-5 text-[#0B6B8A] shrink-0 mt-0.5" />
                <div>
                  <p className="font-display text-xs font-bold tracking-[0.08em] text-[#657589] uppercase">
                    Phone
                  </p>
                  <a
                    href={CLINIC_INFO.phoneHref}
                    className="inline-block font-display text-xl font-bold text-[#0E1F36] hover:text-[#0B6B8A] transition-colors mt-1 tabular-nums"
                  >
                    {CLINIC_INFO.phoneDisplay}
                  </a>
                </div>
              </div>

              <div className="py-5 flex items-start gap-4">
                <Clock className="w-5 h-5 text-[#0B6B8A] shrink-0 mt-0.5" />
                <div>
                  <p className="font-display text-xs font-bold tracking-[0.08em] text-[#657589] uppercase">
                    Listed Opening Information
                  </p>
                  <p className="font-display font-semibold text-[#0E1F36] mt-1">
                    {CLINIC_INFO.openingInfo}
                  </p>
                  <p className="text-xs text-[#657589] mt-1 leading-relaxed">
                    Please contact the clinic to confirm current opening hours and appointment
                    availability.
                  </p>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <a
                href={CLINIC_INFO.googleMapsDirectionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-classic inline-flex items-center gap-2 bg-[#0E1F36] hover:bg-[#0B6B8A] text-white px-6 py-3.5 text-[12px] font-display font-bold tracking-[0.07em] whitespace-nowrap"
              >
                <Navigation className="w-4 h-4" />
                <span>GET DIRECTIONS</span>
              </a>
              <a
                href={CLINIC_INFO.phoneHref}
                className="btn-classic inline-flex items-center gap-2 border border-[#DCE3EC] hover:border-[#0E1F36] text-[#0E1F36] px-6 py-3.5 text-[12px] font-display font-bold tracking-[0.07em] whitespace-nowrap"
              >
                <Phone className="w-4 h-4 text-[#0B6B8A]" />
                <span>CALL CLINIC</span>
              </a>
            </div>

            {/* Compact Contact Enquiry Form */}
            <div className="p-6 bg-[#F4F6F9] border border-[#DCE3EC]">
              <h3 className="font-display text-base font-bold text-[#0E1F36]">
                Quick Contact Enquiry
              </h3>
              {sent ? (
                <div className="mt-3 flex items-start gap-2.5 text-sm text-[#0E1F36]" role="status">
                  <CheckCircle2 className="w-5 h-5 text-[#0B6B8A] shrink-0 mt-0.5" />
                  <div>
                    <p>
                      Enquiry noted for <strong>{name}</strong>. For a direct response, please call{' '}
                      <a
                        href={CLINIC_INFO.phoneHref}
                        className="font-semibold text-[#0B6B8A] underline tabular-nums"
                      >
                        {CLINIC_INFO.phoneDisplay}
                      </a>
                      .
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        setSent(false);
                        setName('');
                        setPhone('');
                        setNote('');
                      }}
                      className="mt-2 text-xs font-semibold text-[#48586B] hover:text-[#0E1F36] underline cursor-pointer"
                    >
                      Send another message
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleQuickEnquiry} noValidate className="mt-4 space-y-3">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <input
                      type="text"
                      aria-label="Your name"
                      placeholder="Your name"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#DCE3EC] text-[#0E1F36] focus:border-[#0B6B8A] focus:outline-none"
                    />
                    <input
                      type="tel"
                      aria-label="Your phone number"
                      placeholder="Phone number"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#DCE3EC] text-[#0E1F36] focus:border-[#0B6B8A] focus:outline-none tabular-nums"
                    />
                  </div>
                  <input
                    type="text"
                    aria-label="Your enquiry message"
                    placeholder="How can the clinic help?"
                    value={note}
                    onChange={(e) => setNote(e.target.value)}
                    className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#DCE3EC] text-[#0E1F36] focus:border-[#0B6B8A] focus:outline-none"
                  />
                  {error && (
                    <p className="text-xs text-[#B44560] flex items-center gap-1">
                      <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                      <span>{error}</span>
                    </p>
                  )}
                  <button
                    type="submit"
                    className="btn-classic px-5 py-2.5 bg-[#0B6B8A] hover:bg-[#08526B] text-white text-xs font-display font-bold tracking-[0.07em] cursor-pointer"
                  >
                    SEND ENQUIRY
                  </button>
                </form>
              )}
            </div>
          </div>

          {/* Right: Embedded Google Map */}
          <div
            ref={mapReveal.ref}
            className={`lg:col-span-7 flex flex-col reveal reveal-right ${
              mapReveal.visible ? 'is-visible' : ''
            }`}
          >
            <div className="relative flex-1 min-h-[380px] lg:min-h-[580px] w-full border border-[#DCE3EC] bg-[#EBF0F5] overflow-hidden">
              <iframe
                title="Map showing Jivantika Diagnostic Clinic, Purbalok, Mukundapur, Kolkata"
                src={CLINIC_INFO.googleMapsEmbedUrl}
                className="absolute inset-0 w-full h-full border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />
            </div>
            <p className="text-xs text-[#657589] mt-3">
              Map reference: {CLINIC_INFO.addressShort} · Plus Code: {CLINIC_INFO.plusCode}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
