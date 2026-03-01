import Navbar from '@/components/Navbar';
import HeroSection from '@/components/HeroSection';
import StatsBar from '@/components/StatsBar';
import AboutSection from '@/components/AboutSection';
import ServicesSection from '@/components/ServicesSection';
import MarqueeBanner from '@/components/MarqueeBanner';
import TeamSection from '@/components/TeamSection';
import Testimonials from '@/components/Testimonials';
import SkillsTicker from '@/components/SkillsTicker';
import ContactSection from '@/components/ContactSection';
import FooterSection from '@/components/FooterSection';

const Index = () => (
  <div className="min-h-screen bg-background">
    <Navbar />
    <HeroSection />
    <StatsBar />
    <AboutSection />
    <ServicesSection />
    <MarqueeBanner />
    <TeamSection />
    <Testimonials />
    <SkillsTicker />
    <ContactSection />
    <FooterSection />
  </div>
);

export default Index;
