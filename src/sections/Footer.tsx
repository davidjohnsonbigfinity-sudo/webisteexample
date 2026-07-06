const quickLinks = ['Home', 'Chapters', 'Book a Session', 'About', 'Get the Book'];
const connectLinks = ['Instagram', 'YouTube', 'Email Newsletter'];

export default function Footer() {
  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, label: string) => {
    e.preventDefault();
    const hrefMap: Record<string, string> = {
      Home: '#home',
      Chapters: '#chapters',
      'Book a Session': '#sessions',
      About: '#about',
      'Get the Book': '#chapters',
    };
    const href = hrefMap[label];
    if (href) {
      const el = document.querySelector(href);
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className="bg-deep-forest pt-20 pb-10">
      <div className="section-container">
        {/* Main Footer Area */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-12 lg:gap-8">
          {/* Column 1 - Brand */}
          <div>
            <h3 className="font-display text-2xl text-white">
              The Modern Twi Guide
            </h3>
            <p className="font-body text-sm text-akan-gold mt-2">
              Learn. Speak. Connect.
            </p>
            <p className="font-body text-sm text-white/50 mt-4 max-w-[280px] leading-[1.6]">
              A practical approach to learning the Akan language, rooted in
              culture and designed for modern learners.
            </p>
          </div>

          {/* Column 2 - Quick Links */}
          <div>
            <h4 className="font-body text-xs font-medium uppercase text-white/40 tracking-[0.1em] mb-5">
              Quick Links
            </h4>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link}>
                  <a
                    href="#"
                    onClick={(e) => handleNavClick(e, link)}
                    className="font-body text-[15px] text-white/70 hover:text-white transition-colors duration-300"
                  >
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3 - Connect */}
          <div>
            <h4 className="font-body text-xs font-medium uppercase text-white/40 tracking-[0.1em] mb-5">
              Connect
            </h4>
            <ul className="space-y-3">
              {connectLinks.map((link) => (
                <li key={link}>
                  <a
                    href="#"
                    className="font-body text-[15px] text-white/70 hover:text-white transition-colors duration-300"
                  >
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-white/10 mt-16 pt-6">
          <p className="font-body text-xs text-white/30 text-center">
            © 2024 The Modern Twi Guide. All rights reserved. Creative
            Direction by Denzel Prempeh for InsigniaHub LLC.
          </p>
        </div>
      </div>
    </footer>
  );
}
