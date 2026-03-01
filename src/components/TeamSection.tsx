import team1 from '@/assets/team-1.jpg';
import team2 from '@/assets/team-2.jpg';
import team3 from '@/assets/team-3.jpg';
import team4 from '@/assets/team-4.jpg';
import team5 from '@/assets/team-5.jpg';
import team6 from '@/assets/team-6.jpg';
import { useScrollAnimation } from '@/hooks/useScrollAnimation';

const team = [
  { img: team1, name: 'Alex Chen', role: 'Co-Founder', bio: '8+ years of experience in digital strategy and creative direction.' },
  { img: team2, name: 'Sarah Kim', role: 'Brand Strategist', bio: '6+ years of experience in brand development and market positioning.' },
  { img: team3, name: 'David Shore', role: 'Senior SEO Specialist', bio: '10+ years of experience in SEO and digital marketing campaigns.' },
  { img: team4, name: 'Emily Wilson', role: 'UX Manager', bio: '5+ years of experience in user experience research and interface design.' },
  { img: team5, name: 'Ryan Miller', role: 'Social Media Specialist', bio: '4+ years of experience in social media strategy and content creation.' },
  { img: team6, name: 'Lisa Torres', role: 'Content Creator', bio: '7+ years of experience in writing and visual storytelling.' },
];

const TeamSection = () => {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <section id="projects" className="py-24 bg-background" ref={ref}>
      <div className={`container mx-auto px-6 transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
        <div className="flex items-center justify-between mb-12 flex-wrap gap-4">
          <h2 className="font-clash font-bold text-4xl md:text-5xl">
            Meet <span className="bg-primary text-primary-foreground px-4 py-1 rounded-full">the</span> Team
          </h2>
          <a href="#" className="bg-primary text-primary-foreground rounded-full px-5 py-2 text-sm font-satoshi font-medium hover:opacity-90 transition-opacity">
            Join our Team →
          </a>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {team.map(member => (
            <div key={member.name} className="bg-card border border-border rounded-2xl p-6 hover:border-primary/30 transition-colors">
              <div className="flex items-center gap-4 mb-4">
                <img src={member.img} alt={member.name} className="w-14 h-14 rounded-full object-cover" />
                <div>
                  <p className="font-clash font-semibold text-foreground">{member.name}</p>
                  <p className="text-sm text-muted-foreground font-satoshi">{member.role}</p>
                </div>
              </div>
              <p className="text-sm text-muted-foreground font-satoshi">{member.bio}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TeamSection;
