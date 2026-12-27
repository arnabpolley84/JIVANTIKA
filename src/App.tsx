import { useCallback, useState } from 'react';
import { AboutSection } from './components/AboutSection';
import { AppointmentSection } from './components/AppointmentSection';
import { ContactSection } from './components/ContactSection';
import { DiagnosticsSection } from './components/DiagnosticsSection';
import { DoctorProfileSection } from './components/DoctorProfileSection';
import { FinalCtaSection } from './components/FinalCtaSection';
import { Footer } from './components/Footer';
import { GynaecologySection } from './components/GynaecologySection';
import { Header } from './components/Header';
import { HeroSlider } from './components/HeroSlider';
import { PromoOfferBanner } from './components/PromoOfferBanner';
import { TestimonialsSection } from './components/TestimonialsSection';
import { WhyChooseSection } from './components/WhyChooseSection';
import { CONSULTATION_TYPES } from './data/clinicData';

export default function App() {
  const [preselectedType, setPreselectedType] = useState<string>('');
  const [preselectedNote, setPreselectedNote] = useState<string>('');

  const scrollToAppointment = useCallback((type?: string, note?: string) => {
    if (type) setPreselectedType(type);
    if (note !== undefined) setPreselectedNote(note);
    const el = document.getElementById('appointment');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  const scrollToContact = useCallback(() => {
    const el = document.getElementById('contact');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  return (
    <div className="min-h-screen w-full bg-white text-[#152233] flex flex-col">
      <Header onBookClick={() => scrollToAppointment()} />

      <main className="flex-1">
        <HeroSlider onBookClick={() => scrollToAppointment()} />
        <AboutSection onContactClick={scrollToContact} />
        <GynaecologySection
          onEnquireType={(consultationType) =>
            scrollToAppointment(consultationType, `Enquiry regarding ${consultationType}.`)
          }
        />
        <DiagnosticsSection
          onEnquireDiagnostics={(note) =>
            scrollToAppointment(CONSULTATION_TYPES[3], note ?? 'General diagnostic enquiry.')
          }
        />
        <PromoOfferBanner
          onBookOffer={() =>
            scrollToAppointment(
              CONSULTATION_TYPES[3],
              'Enquiry regarding the 25% discount on TVS and Pap Smear (valid until 31 December 2026).'
            )
          }
        />
        <WhyChooseSection />
        <TestimonialsSection />
        <DoctorProfileSection onBookClick={() => scrollToAppointment(CONSULTATION_TYPES[0], '')} />
        <AppointmentSection
          preselectedType={preselectedType}
          preselectedNote={preselectedNote}
        />
        <ContactSection />
        <FinalCtaSection onBookClick={() => scrollToAppointment()} />
      </main>

      <Footer />
    </div>
  );
}
