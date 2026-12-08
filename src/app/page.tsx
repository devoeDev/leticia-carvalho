import { Navbar } from '@/components/sections/Navbar';
import { HeroSection } from '@/components/sections/HeroSection';
import { AboutSection } from '@/components/sections/AboutSection';
import { PracticeAreasSection } from '@/components/sections/PracticeAreasSection';
import { PhilosophySection } from '@/components/sections/PhilosophySection';
import { CredentialsSection } from '@/components/sections/CredentialsSection';
import { LocationsSection } from '@/components/sections/LocationsSection';
import { InstagramSection } from '@/components/sections/InstagramSection';
import { FooterSection } from '@/components/sections/FooterSection';

export default function HomePage() {
  return (
    <div className="min-h-screen flex flex-col bg-obsidian text-ivory">
      <Navbar />
      <main className="flex-1">
        <HeroSection />
        <AboutSection />
        <PracticeAreasSection />
        <PhilosophySection />
        <CredentialsSection />
        <LocationsSection />
        <InstagramSection />
      </main>
      <FooterSection />
    </div>
  );
}
