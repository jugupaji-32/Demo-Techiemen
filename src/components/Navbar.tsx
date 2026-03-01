import { useState, useEffect } from 'react';

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const links = ['About Us', 'Services', 'Projects', 'Contact'];

  return (
    <nav className={`fixed top-4 left-1/2 -translate-x-1/2 z-50 transition-all duration-300 ${scrolled ? 'backdrop-blur-xl bg-background/80' : 'bg-background'} rounded-full border border-border px-6 py-3`}>
      <div className="flex items-center gap-8">
        <div className="hidden md:flex items-center gap-6">
          {links.slice(0, 2).map(link => (
            <a key={link} href={`#${link.toLowerCase().replace(' ', '-')}`} className="text-sm text-muted-foreground hover:text-foreground transition-colors hover:bg-secondary px-3 py-1.5 rounded-full">
              {link}
            </a>
          ))}
        </div>
        <a href="/" className="font-clash font-bold text-lg text-foreground whitespace-nowrap">
          <span className="text-primary">✳</span> Techiemengo
        </a>
        <div className="hidden md:flex items-center gap-6">
          {links.slice(2).map(link => (
            <a key={link} href={link === 'Contact' ? '/contact' : `#${link.toLowerCase().replace(' ', '-')}`} className="text-sm text-muted-foreground hover:text-foreground transition-colors hover:bg-secondary px-3 py-1.5 rounded-full">
              {link}
            </a>
          ))}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
