import { useCountUp } from '@/hooks/useScrollAnimation';

const stats = [
  { value: 2000, suffix: '+', label: 'Company' },
  { value: 10, suffix: '+', label: 'Years Exp.' },
  { value: 800, suffix: '+', label: 'Hours of Digital' },
  { value: 150, suffix: 'M+', label: 'In Tracked Revenue' },
];

const StatItem = ({ value, suffix, label }: { value: number; suffix: string; label: string }) => {
  const { ref, count } = useCountUp(value);
  return (
    <div ref={ref} className="text-center px-4">
      <p className="font-clash font-bold text-3xl md:text-4xl text-primary animate-count-up animate-pulse-once transform transition-all duration-500 hover:scale-110">{count}{suffix}</p>
      <p className="text-sm text-muted-foreground mt-1 font-satoshi animate-fade-in-up">{label}</p>
    </div>
  );
};

const StatsBar = () => (
  <section className="container mx-auto px-6 -mt-6 relative z-20">
    <div className="bg-card border border-border rounded-2xl py-8 px-6 grid grid-cols-2 md:grid-cols-4 gap-6">
      {stats.map(s => <StatItem key={s.label} {...s} />)}
    </div>
  </section>
);

export default StatsBar;
