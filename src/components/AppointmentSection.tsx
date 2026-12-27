import { useEffect, useState } from 'react';
import { AlertCircle, CheckCircle2, Phone } from 'lucide-react';
import { CLINIC_INFO, CONSULTATION_TYPES } from '../data/clinicData';
import { useReveal } from '../hooks/useReveal';

interface AppointmentSectionProps {
  preselectedType: string;
  preselectedNote: string;
}

interface FormState {
  name: string;
  phone: string;
  email: string;
  consultationType: string;
  date: string;
  time: string;
  message: string;
}

interface FormErrors {
  name?: string;
  phone?: string;
  email?: string;
  consultationType?: string;
  date?: string;
  time?: string;
}

const INITIAL_FORM: FormState = {
  name: '',
  phone: '',
  email: '',
  consultationType: CONSULTATION_TYPES[0],
  date: '',
  time: '',
  message: '',
};

const TIME_SLOTS = [
  'Morning (9:00 AM – 12:00 PM)',
  'Afternoon (12:00 PM – 4:00 PM)',
  'Evening (4:00 PM – 8:30 PM)',
  'Flexible / Call to Confirm',
];

function isValidEmail(value: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value.trim());
}

function isValidPhone(value: string) {
  const digits = value.replace(/\D/g, '');
  return digits.length >= 10 && digits.length <= 13;
}

export function AppointmentSection({ preselectedType, preselectedNote }: AppointmentSectionProps) {
  const [form, setForm] = useState<FormState>(INITIAL_FORM);
  const [errors, setErrors] = useState<FormErrors>({});
  const [submittedData, setSubmittedData] = useState<FormState | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const leftReveal = useReveal<HTMLDivElement>();
  const formReveal = useReveal<HTMLDivElement>();

  useEffect(() => {
    if (!preselectedType && !preselectedNote) return;
    setForm((prev) => ({
      ...prev,
      consultationType: preselectedType || prev.consultationType,
      message: preselectedNote || prev.message,
    }));
    setSubmittedData(null);
  }, [preselectedType, preselectedNote]);

  const todayIso = new Date().toISOString().split('T')[0];

  const validate = (data: FormState): FormErrors => {
    const next: FormErrors = {};
    if (!data.name.trim() || data.name.trim().length < 2) {
      next.name = 'Please enter the patient name.';
    }
    if (!data.phone.trim()) {
      next.phone = 'Please enter a phone number.';
    } else if (!isValidPhone(data.phone)) {
      next.phone = 'Please enter a valid 10-digit phone number.';
    }
    if (!data.email.trim()) {
      next.email = 'Please enter an email address.';
    } else if (!isValidEmail(data.email)) {
      next.email = 'Please enter a valid email address.';
    }
    if (!data.consultationType) {
      next.consultationType = 'Please select a consultation type.';
    }
    if (!data.date) {
      next.date = 'Please choose a preferred date.';
    } else if (data.date < todayIso) {
      next.date = 'Please select today or a future date.';
    }
    if (!data.time) {
      next.time = 'Please choose a preferred time window.';
    }
    return next;
  };

  const handleChange = (field: keyof FormState, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field as keyof FormErrors]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const validation = validate(form);
    if (Object.keys(validation).length > 0) {
      setErrors(validation);
      return;
    }

    setSubmitting(true);
    // Structured request payload ready for future backend API integration
    window.setTimeout(() => {
      setSubmittedData({ ...form });
      setSubmitting(false);
    }, 350);
  };

  const handleReset = () => {
    setSubmittedData(null);
    setForm(INITIAL_FORM);
    setErrors({});
  };

  const inputBase =
    'w-full px-4 py-3 text-[15px] bg-white border text-[#0E1F36] placeholder:text-[#8A99AA] transition-colors focus:border-[#0B6B8A] focus:outline-none';

  return (
    <section
      id="appointment"
      aria-labelledby="appointment-heading"
      className="py-20 sm:py-24 lg:py-32 bg-[#F4F6F9] border-b border-[#E3E8EF]"
    >
      <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Editorial Guidance */}
          <div
            ref={leftReveal.ref}
            className={`lg:col-span-5 reveal reveal-left ${leftReveal.visible ? 'is-visible' : ''}`}
          >
            <p className="font-display text-xs font-bold tracking-[0.14em] text-[#0B6B8A] uppercase">
              Appointment Request
            </p>
            <h2
              id="appointment-heading"
              className="font-display text-[clamp(2rem,3.4vw,3rem)] font-bold text-[#0E1F36] leading-[1.12] tracking-[-0.02em] mt-3"
            >
              Book Your Appointment
            </h2>
            <p className="mt-5 text-[16px] leading-[1.7] text-[#48586B] max-w-[44ch]">
              Submit an appointment request for gynaecological consultation, pregnancy-related
              enquiry, or diagnostic services at Jivantika Diagnostic Clinic.
            </p>

            <div className="mt-8 p-6 bg-white border border-[#DCE3EC]">
              <p className="font-display text-xs font-bold tracking-[0.08em] text-[#0E1F36] uppercase">
                Important Note
              </p>
              <p className="mt-2 text-sm leading-[1.68] text-[#48586B]">
                Submitting this form prepares an <strong className="text-[#0E1F36]">appointment request</strong>{' '}
                only and does not automatically confirm a slot. For immediate confirmation, please
                call the clinic directly.
              </p>
              <a
                href={CLINIC_INFO.phoneHref}
                className="mt-4 inline-flex items-center gap-2 font-display text-sm font-bold text-[#0B6B8A] hover:text-[#08526B] transition-colors tabular-nums"
              >
                <Phone className="w-4 h-4" />
                <span>{CLINIC_INFO.phoneDisplay}</span>
              </a>
            </div>

            <div className="mt-6 text-xs leading-relaxed text-[#657589] space-y-1">
              <p>Listed opening information: {CLINIC_INFO.openingInfo}</p>
              <p>Please contact the clinic to confirm doctor availability.</p>
            </div>
          </div>

          {/* Right Form Card */}
          <div
            ref={formReveal.ref}
            className={`lg:col-span-7 bg-white border border-[#DCE3EC] p-6 sm:p-10 lg:p-12 reveal reveal-right ${
              formReveal.visible ? 'is-visible' : ''
            }`}
          >
            {submittedData ? (
              <div className="py-6 space-y-6" role="status" aria-live="polite">
                <div className="flex items-start gap-4">
                  <CheckCircle2 className="w-7 h-7 text-[#0B6B8A] shrink-0 mt-0.5" />
                  <div>
                    <h3 className="font-display text-2xl font-bold text-[#0E1F36]">
                      Appointment Request Recorded
                    </h3>
                    <p className="mt-2 text-[15px] leading-relaxed text-[#48586B]">
                      Thank you, <strong className="text-[#0E1F36]">{submittedData.name}</strong>.
                      Your request details are captured below. Because live online booking is not
                      yet linked to a backend scheduler on this page, please call the clinic to
                      confirm your slot.
                    </p>
                  </div>
                </div>

                <dl className="border-t border-b border-[#DCE3EC] divide-y divide-[#EBF0F5] text-sm">
                  <div className="py-3 flex justify-between gap-4">
                    <dt className="text-[#657589]">Consultation Type</dt>
                    <dd className="font-medium text-[#0E1F36] text-right">
                      {submittedData.consultationType}
                    </dd>
                  </div>
                  <div className="py-3 flex justify-between gap-4">
                    <dt className="text-[#657589]">Preferred Date &amp; Time</dt>
                    <dd className="font-medium text-[#0E1F36] text-right tabular-nums">
                      {submittedData.date} · {submittedData.time}
                    </dd>
                  </div>
                  <div className="py-3 flex justify-between gap-4">
                    <dt className="text-[#657589]">Phone</dt>
                    <dd className="font-medium text-[#0E1F36] text-right tabular-nums">
                      {submittedData.phone}
                    </dd>
                  </div>
                  <div className="py-3 flex justify-between gap-4">
                    <dt className="text-[#657589]">Email</dt>
                    <dd className="font-medium text-[#0E1F36] text-right">{submittedData.email}</dd>
                  </div>
                </dl>

                <div className="flex flex-wrap items-center gap-4 pt-2">
                  <a
                    href={CLINIC_INFO.phoneHref}
                    className="btn-classic inline-flex items-center gap-2 bg-[#0B6B8A] hover:bg-[#08526B] text-white px-6 py-3.5 text-[13px] font-display font-bold tracking-[0.06em]"
                  >
                    <Phone className="w-4 h-4" />
                    <span>CALL {CLINIC_INFO.phoneDisplay} TO CONFIRM</span>
                  </a>
                  <button
                    type="button"
                    onClick={handleReset}
                    className="font-display text-xs font-bold tracking-[0.06em] text-[#48586B] hover:text-[#0E1F36] underline underline-offset-4 cursor-pointer"
                  >
                    Submit Another Request
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="appt-name"
                      className="block font-display text-xs font-bold tracking-[0.06em] text-[#0E1F36] uppercase mb-2"
                    >
                      Patient Name *
                    </label>
                    <input
                      id="appt-name"
                      type="text"
                      autoComplete="name"
                      placeholder="Full name"
                      value={form.name}
                      onChange={(e) => handleChange('name', e.target.value)}
                      className={`${inputBase} ${errors.name ? 'border-[#B44560]' : 'border-[#DCE3EC]'}`}
                      aria-invalid={Boolean(errors.name)}
                    />
                    {errors.name && (
                      <p className="mt-1.5 text-xs text-[#B44560] flex items-center gap-1">
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                        <span>{errors.name}</span>
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="appt-phone"
                      className="block font-display text-xs font-bold tracking-[0.06em] text-[#0E1F36] uppercase mb-2"
                    >
                      Phone Number *
                    </label>
                    <input
                      id="appt-phone"
                      type="tel"
                      autoComplete="tel"
                      placeholder="e.g. 98765 43210"
                      value={form.phone}
                      onChange={(e) => handleChange('phone', e.target.value)}
                      className={`${inputBase} tabular-nums ${errors.phone ? 'border-[#B44560]' : 'border-[#DCE3EC]'}`}
                      aria-invalid={Boolean(errors.phone)}
                    />
                    {errors.phone && (
                      <p className="mt-1.5 text-xs text-[#B44560] flex items-center gap-1">
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                        <span>{errors.phone}</span>
                      </p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="appt-email"
                      className="block font-display text-xs font-bold tracking-[0.06em] text-[#0E1F36] uppercase mb-2"
                    >
                      Email Address *
                    </label>
                    <input
                      id="appt-email"
                      type="email"
                      autoComplete="email"
                      placeholder="name@example.com"
                      value={form.email}
                      onChange={(e) => handleChange('email', e.target.value)}
                      className={`${inputBase} ${errors.email ? 'border-[#B44560]' : 'border-[#DCE3EC]'}`}
                      aria-invalid={Boolean(errors.email)}
                    />
                    {errors.email && (
                      <p className="mt-1.5 text-xs text-[#B44560] flex items-center gap-1">
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                        <span>{errors.email}</span>
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="appt-type"
                      className="block font-display text-xs font-bold tracking-[0.06em] text-[#0E1F36] uppercase mb-2"
                    >
                      Consultation Type *
                    </label>
                    <select
                      id="appt-type"
                      value={form.consultationType}
                      onChange={(e) => handleChange('consultationType', e.target.value)}
                      className={`${inputBase} ${errors.consultationType ? 'border-[#B44560]' : 'border-[#DCE3EC]'}`}
                    >
                      {CONSULTATION_TYPES.map((type) => (
                        <option key={type} value={type}>
                          {type}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="appt-date"
                      className="block font-display text-xs font-bold tracking-[0.06em] text-[#0E1F36] uppercase mb-2"
                    >
                      Preferred Appointment Date *
                    </label>
                    <input
                      id="appt-date"
                      type="date"
                      min={todayIso}
                      value={form.date}
                      onChange={(e) => handleChange('date', e.target.value)}
                      className={`${inputBase} tabular-nums ${errors.date ? 'border-[#B44560]' : 'border-[#DCE3EC]'}`}
                      aria-invalid={Boolean(errors.date)}
                    />
                    {errors.date && (
                      <p className="mt-1.5 text-xs text-[#B44560] flex items-center gap-1">
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                        <span>{errors.date}</span>
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="appt-time"
                      className="block font-display text-xs font-bold tracking-[0.06em] text-[#0E1F36] uppercase mb-2"
                    >
                      Preferred Time *
                    </label>
                    <select
                      id="appt-time"
                      value={form.time}
                      onChange={(e) => handleChange('time', e.target.value)}
                      className={`${inputBase} ${errors.time ? 'border-[#B44560]' : 'border-[#DCE3EC]'}`}
                      aria-invalid={Boolean(errors.time)}
                    >
                      <option value="">Select preferred time</option>
                      {TIME_SLOTS.map((slot) => (
                        <option key={slot} value={slot}>
                          {slot}
                        </option>
                      ))}
                    </select>
                    {errors.time && (
                      <p className="mt-1.5 text-xs text-[#B44560] flex items-center gap-1">
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                        <span>{errors.time}</span>
                      </p>
                    )}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="appt-message"
                    className="block font-display text-xs font-bold tracking-[0.06em] text-[#0E1F36] uppercase mb-2"
                  >
                    Message (Optional)
                  </label>
                  <textarea
                    id="appt-message"
                    rows={3}
                    placeholder="Share any enquiry details or questions for the clinic team..."
                    value={form.message}
                    onChange={(e) => handleChange('message', e.target.value)}
                    className={`${inputBase} border-[#DCE3EC] resize-y`}
                  />
                </div>

                <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <button
                    type="submit"
                    disabled={submitting}
                    className="btn-classic w-full sm:w-auto inline-flex items-center justify-center bg-[#0B6B8A] hover:bg-[#08526B] disabled:opacity-70 text-white px-8 py-4 text-[13px] font-display font-bold tracking-[0.07em] whitespace-nowrap cursor-pointer"
                  >
                    {submitting ? 'PREPARING REQUEST...' : 'SUBMIT APPOINTMENT REQUEST'}
                  </button>
                  <p className="text-xs text-[#657589]">
                    Request only · Not an instant confirmation
                  </p>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
