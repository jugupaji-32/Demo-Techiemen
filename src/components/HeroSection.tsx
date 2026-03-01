import heroWoman from '@/assets/hero-woman.png';
import { useScrollAnimation } from '@/hooks/useScrollAnimation';

const HeroSection = () => {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <section ref={ref} className="relative bg-hero text-hero-foreground pt-28 pb-16 overflow-hidden">
      {/* Decorative sparkles */}
      <span className="absolute top-24 left-12 text-primary text-4xl animate-pulse">✳</span>
      <span className="absolute top-40 right-20 text-primary text-2xl animate-pulse delay-300">✦</span>
      <span className="absolute bottom-20 left-1/4 text-primary text-3xl animate-pulse delay-500">✳</span>

      <div className={`container mx-auto px-6 transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-8">
            <h1 className="font-clash font-bold text-5xl md:text-6xl lg:text-7xl leading-tight">
              Empowering Brands Through Creative Solutions
              <span className="text-primary ml-2">~</span>
            </h1>
            <p className="text-hero-foreground/70 max-w-md text-lg font-satoshi">
              From web development to branding, we deliver innovative strategies that elevate your brand and drive growth. Let's create something exceptional together.
            </p>
            <div className="flex items-center gap-4 flex-wrap">
              <a href="#contact" className="bg-hero-foreground text-hero rounded-full px-7 py-3 font-satoshi font-medium text-sm hover:opacity-90 transition-opacity">
                Start Your Project
              </a>
              <a href="#about-us" className="border border-hero-foreground/30 text-hero-foreground rounded-full px-7 py-3 font-satoshi font-medium text-sm hover:bg-hero-foreground/5 transition-colors">
                Let's Collaborate
              </a>
            </div>
            <a href="#about-us" className="inline-block border border-hero-foreground/20 rounded-full px-5 py-2 text-sm text-hero-foreground/70 hover:bg-hero-foreground/5 transition-colors">
              Innovate Your Brand
            </a>
          </div>

          <div className="relative flex justify-center">
            {/* Circle background */}
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-80 h-80 md:w-96 md:h-96 bg-hero-foreground/5 rounded-full" />
            </div>
            <img src={heroWoman} alt="Creative professional" className="relative z-10 w-72 md:w-80 lg:w-96 object-contain" />

            {/* Experience badge */}
            <div className="absolute top-8 right-0 lg:right-8 bg-hero-foreground text-hero rounded-2xl px-5 py-3 z-20">
              <div className="flex items-center gap-2 mb-1">
                {[...Array(5)].map((_, i) => (
                  <span key={i} className="text-primary text-xs">★</span>
                ))}
              </div>
              <p className="font-clash font-bold text-2xl">10 Years</p>
              <p className="text-xs text-hero/70">Experience</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
