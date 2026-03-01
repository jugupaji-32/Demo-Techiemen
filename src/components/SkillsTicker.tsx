const skills = ['UX Design', 'App Design', 'Dashboard', 'Wireframe', 'User Research', 'Prototyping', 'Branding'];

const SkillsTicker = () => (
  <section className="py-8 bg-background border-y border-border overflow-hidden">
    <div className="flex whitespace-nowrap animate-marquee">
      {[...Array(4)].map((_, i) => (
        <div key={i} className="flex items-center gap-4 mx-4">
          {skills.map((skill, j) => (
            <span
              key={`${i}-${j}`}
              className={`px-5 py-2 rounded-full text-sm font-satoshi font-medium whitespace-nowrap ${
                j % 2 === 0
                  ? 'bg-primary text-primary-foreground'
                  : 'bg-card border border-border text-foreground'
              }`}
            >
              {skill}
            </span>
          ))}
        </div>
      ))}
    </div>
  </section>
);

export default SkillsTicker;
