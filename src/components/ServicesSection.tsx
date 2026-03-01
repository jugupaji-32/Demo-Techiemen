import servicesDesigner from '@/assets/services-designer.jpg';
import { useScrollAnimation } from '@/hooks/useScrollAnimation';

const services = [
  { num: '01', name: 'UI/UX Design' },
  { num: '02', name: 'Web Development' },
  { num: '03', name: '3D Designs' },
  { num: '04', name: 'Motion Graphics' },
];

const ServicesSection = () => {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <section id="services" className="py-24 bg-background" ref={ref}>
      <div className={`container mx-auto px-6 transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
        <p className="text-xs text-muted-foreground uppercase tracking-widest mb-4 font-satoshi">What We Do</p>
        <div className="grid lg:grid-cols-2 gap-16">
          <div>
            <h2 className="font-clash font-bold text-4xl md:text-5xl mb-4">
              Our <span className="bg-primary text-primary-foreground px-4 py-1 rounded-full">Services</span>
            </h2>
            <p className="text-muted-foreground font-satoshi mb-10 max-w-md">
              We offer a range of creative and digital services designed to help your brand stand out.
            </p>

            <div className="space-y-1">
              {services.map(s => (
                <a key={s.num} href="#" className="group flex items-center justify-between py-4 px-4 rounded-xl hover:bg-secondary transition-colors border border-transparent hover:border-border">
                  <div className="flex items-center gap-4">
                    <span className="text-muted-foreground font-satoshi text-sm">{s.num}</span>
                    <span className="font-clash font-semibold text-lg text-foreground">{s.name}</span>
                  </div>
                  <span className="text-muted-foreground group-hover:text-primary group-hover:translate-x-1 transition-all">→</span>
                </a>
              ))}
            </div>
          </div>

          <div className="relative">
            <img src={servicesDesigner} alt="Designer at work" className="w-full h-80 object-cover rounded-2xl" />
            <div className="absolute top-4 right-4 bg-card/90 backdrop-blur-sm border border-border rounded-xl px-4 py-3 max-w-48">
              <p className="text-xs text-muted-foreground font-satoshi">Ever wondered how design magic happens?</p>
            </div>

            <div className="flex gap-3 mt-4">
              <a href="#" className="flex-1 bg-primary text-primary-foreground rounded-xl px-4 py-4 font-satoshi font-medium text-sm hover:opacity-90 transition-opacity">
                See how we work <span className="ml-1">↗</span>
              </a>
              <a href="#" className="flex-1 bg-primary text-primary-foreground rounded-xl px-4 py-4 font-satoshi font-medium text-sm hover:opacity-90 transition-opacity">
                Meet our expert <span className="ml-1">↗</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
