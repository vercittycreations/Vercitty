import { AboutSection } from '../sections/AboutSection';
import { ContactSection } from '../sections/ContactSection';
import { HeroSection } from '../sections/HeroSection';
import { ProcessSection } from '../sections/ProcessSection';
import { ServicesSection } from '../sections/ServicesSection';
import { TeamSection } from '../sections/TeamSection';
import { WorkSection } from '../sections/WorkSection';

export function HomePage() {
  return (
    <>
      <HeroSection />
      <WorkSection />
      <ServicesSection />
      <div id="about">
        <AboutSection />
        <TeamSection />
        <ProcessSection />
      </div>
      <ContactSection />
    </>
  );
}
