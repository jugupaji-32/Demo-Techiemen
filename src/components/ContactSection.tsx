import { useState } from 'react';
import { useScrollAnimation } from '@/hooks/useScrollAnimation';

const ContactSection = () => {
  const [email, setEmail] = useState('');
  const { ref, isVisible } = useScrollAnimation();

  return (
    <section id="contact" className="py-24 bg-background" ref={ref}>
      <div className={`container mx-auto px-6 transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <h2 className="font-clash font-bold text-4xl md:text-5xl text-foreground">
              Get in Touch Today!
            </h2>
            <p className="text-muted-foreground font-satoshi max-w-md">
              Let's transform your vision into an exceptional digital experience. Whether you're looking for a complete rebrand, a stunning website, or a marketing strategy — we're here to help.
            </p>
            <div className="flex gap-3 max-w-md">
              <input
                type="email"
                placeholder="Enter your email"
                value={email}
                onChange={e => setEmail(e.target.value)}
                className="flex-1 bg-card border border-border rounded-full px-5 py-3 text-foreground placeholder:text-muted-foreground font-satoshi text-sm focus:outline-none focus:ring-2 focus:ring-primary"
              />
              <button className="bg-primary text-primary-foreground rounded-full px-6 py-3 font-satoshi font-medium text-sm hover:opacity-90 transition-opacity">
                Submit
              </button>
            </div>
          </div>

          <div className="relative flex justify-center">
            <div className="w-72 h-72 md:w-80 md:h-80 bg-primary rounded-3xl absolute -z-0 rotate-3" />
            <div className="w-72 h-72 md:w-80 md:h-80 bg-secondary rounded-3xl relative z-10 overflow-hidden flex items-end justify-center">
              <div className="text-center p-6">
                <span className="text-6xl">👋</span>
                <p className="font-clash font-bold text-foreground text-xl mt-3">Let's Talk!</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
