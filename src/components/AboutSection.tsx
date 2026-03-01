import aboutTeam from '@/assets/about-team.jpg';
import aboutWoman from '@/assets/about-woman.jpg';
import { useScrollAnimation } from '@/hooks/useScrollAnimation';

const AboutSection = () => {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <section id="about-us" className="py-24 bg-hero text-hero-foreground" ref={ref}>
      <div className={`container mx-auto px-6 transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
        <div className="grid lg:grid-cols-2 gap-12 mb-16">
          <h2 className="font-clash font-bold text-4xl md:text-5xl leading-tight">
            Turning Ideas Into Masterpieces
          </h2>
          <p className="text-hero-foreground/60 font-satoshi text-lg self-end">
            We may be a compact team, but our creativity knows no bounds. By staying agile and working hand-in-hand with our clients, we transform ideas into cutting-edge designs that make a lasting impression.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6 relative">
          <div className="relative overflow-hidden rounded-2xl">
            <img src={aboutTeam} alt="Team working" className="w-full h-72 object-cover" />
            <span className="absolute top-4 left-4 text-primary text-3xl">✳</span>
          </div>
          <div className="relative overflow-hidden rounded-2xl">
            <img src={aboutWoman} alt="Designer thinking" className="w-full h-72 object-cover" />
          </div>
          {/* Green badge */}
          <div className="absolute bottom-4 left-4 md:bottom-6 md:left-6 bg-primary text-primary-foreground px-6 py-3 rounded-lg font-clash font-semibold text-sm uppercase tracking-wider z-10">
            A Creative Design Agency
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
