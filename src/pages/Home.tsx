import { Navbar } from '../components/Navbar/Navbar';
import { Hero } from '../components/Hero/Hero';
import { AboutSection } from '../sections/About/AboutSection';
import { ProgramsSection } from '../sections/Programs/ProgramsSection';
import { WhyChooseUsSection } from '../sections/WhyChooseUs/WhyChooseUsSection';
import { ActivitiesSection } from '../sections/Activities/ActivitiesSection';
import { GallerySection } from '../sections/Gallery/GallerySection';
import { AdmissionsCTASection } from '../sections/Admissions/AdmissionsCTASection';
import { FAQSection } from '../sections/FAQ/FAQSection';
import { ContactSection } from '../components/Contact/ContactSection';
import { Footer } from '../components/Footer/Footer';

export function Home() {
  return (
    <div className="min-h-screen bg-[#FFFDF7] text-[#344054]">
      <Navbar />
      <main>
        <Hero />
        <AboutSection />
        <ProgramsSection />
        <WhyChooseUsSection />
        <ActivitiesSection />
        <GallerySection />
        <AdmissionsCTASection />
        <FAQSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}
