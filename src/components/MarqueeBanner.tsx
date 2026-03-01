const MarqueeBanner = () => {
  const text = 'Innovate  ✳  Inspire  ✳  Create  ✳  ';
  return (
    <section className="py-10 bg-background border-y border-border overflow-hidden">
      <div className="flex whitespace-nowrap animate-marquee">
        {[...Array(4)].map((_, i) => (
          <span key={i} className="font-clash font-bold text-5xl md:text-7xl italic text-foreground mx-4">
            {text}
          </span>
        ))}
      </div>
    </section>
  );
};

export default MarqueeBanner;
