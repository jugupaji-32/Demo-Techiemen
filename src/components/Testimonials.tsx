import team1 from '@/assets/team-1.jpg';
import team6 from '@/assets/team-6.jpg';
import { useScrollAnimation } from '@/hooks/useScrollAnimation';

const testimonials = [
  {
    img: team1,
    name: 'Alan Baker',
    role: 'CEO, TechVision',
    text: 'Working with Techiemengo has been an incredible experience. They truly listened to our needs and delivered stunning design that exceeded our expectations. We couldn\'t be happier with the results!',
  },
  {
    img: team6,
    name: 'Christina Miller',
    role: 'Marketing Director',
    text: 'The team\'s creativity and technical skills are unmatched. They transformed our brand identity completely and the results speak for themselves. Highly recommended for anyone looking for top-quality digital work.',
  },
];

const Testimonials = () => {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <section id="reviews" className="py-24 bg-background" ref={ref}>
      <div className={`container mx-auto px-6 transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
        <div className="grid md:grid-cols-2 gap-6">
          {testimonials.map(t => (
            <div key={t.name} className="bg-card border border-border rounded-2xl p-8">
              <div className="flex items-center gap-4 mb-4">
                <img src={t.img} alt={t.name} className="w-12 h-12 rounded-full object-cover" />
                <div>
                  <p className="font-clash font-semibold text-foreground">{t.name}</p>
                  <p className="text-xs text-muted-foreground font-satoshi">{t.role}</p>
                </div>
              </div>
              <div className="flex gap-1 mb-3">
                {[...Array(5)].map((_, i) => <span key={i} className="text-primary text-sm">★</span>)}
              </div>
              <p className="text-muted-foreground font-satoshi text-sm leading-relaxed">{t.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
