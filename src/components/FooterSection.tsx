import { useState } from 'react';

const links = {
  Company: ['About Us', 'Our Team', 'Careers', 'Contact'],
  Support: ['FAQ', 'Help Center', 'Privacy Policy', 'Terms'],
  Resources: ['Blog', 'Case Studies', 'Templates', 'Documentation'],
};

const FooterSection = () => {
  const [email, setEmail] = useState('');

  return (
    <footer className="bg-primary text-primary-foreground py-16">
      <div className="container mx-auto px-6">
        <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-12 mb-12">
          <div className="lg:col-span-1">
            <p className="font-clash font-bold text-xl mb-4">
              <span>✳</span> Techiemengo
            </p>
            <p className="text-primary-foreground/70 text-sm font-satoshi">
              Empowering brands through creative digital solutions.
            </p>
          </div>

          {Object.entries(links).map(([title, items]) => (
            <div key={title}>
              <p className="font-clash font-semibold mb-4">{title}</p>
              <ul className="space-y-2">
                {items.map(item => (
                  <li key={item}>
                    <a href="#" className="text-sm text-primary-foreground/70 hover:text-primary-foreground font-satoshi transition-colors">{item}</a>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          <div>
            <p className="font-clash font-semibold mb-4">Subscribe to our newsletter</p>
            <div className="flex gap-2">
              <input
                type="email"
                placeholder="Your email"
                value={email}
                onChange={e => setEmail(e.target.value)}
                className="flex-1 bg-primary-foreground/10 border border-primary-foreground/20 rounded-full px-4 py-2 text-sm text-primary-foreground placeholder:text-primary-foreground/50 font-satoshi focus:outline-none"
              />
              <button className="bg-primary-foreground text-primary rounded-full px-4 py-2 text-sm font-satoshi font-medium hover:opacity-90 transition-opacity">
                Subscribe
              </button>
            </div>
          </div>
        </div>

        <div className="border-t border-primary-foreground/20 pt-6 text-center">
          <p className="text-sm text-primary-foreground/60 font-satoshi">
            © 2026 Techiemengo. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default FooterSection;
