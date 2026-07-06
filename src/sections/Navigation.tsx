import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';

const navLinks = [
  { label: 'Home', href: '#home' },
  { label: 'Chapters', href: '#chapters' },
  { label: 'Book a Session', href: '#sessions' },
  { label: 'About', href: '#about' },
];

export default function Navigation() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 100);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setMobileOpen(false);
    const el = document.querySelector(href);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <nav
      className={`fixed top-0 left-0 w-full z-50 h-[72px] flex items-center transition-all duration-300 ${
        scrolled
          ? 'bg-parchment/[0.95] backdrop-blur-md shadow-[0_1px_0_rgba(26,46,38,0.08)]'
          : 'bg-transparent'
      }`}
    >
      <div className="section-container w-full flex items-center justify-between">
        {/* Logo */}
        <a
          href="#home"
          onClick={(e) => handleNavClick(e, '#home')}
          className="font-display text-xl font-semibold text-deep-forest tracking-tight"
        >
          The Modern Twi Guide
        </a>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={(e) => handleNavClick(e, link.href)}
              className="nav-link hover:text-terracotta transition-colors duration-300"
            >
              {link.label}
            </a>
          ))}
          <a
            href="#chapters"
            onClick={(e) => handleNavClick(e, '#chapters')}
            className="font-body text-sm font-medium uppercase tracking-[0.08em] bg-terracotta text-white px-7 py-3 rounded-full hover:scale-[1.03] transition-transform duration-300"
          >
            Get the Book
          </a>
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className="md:hidden p-2 text-deep-forest"
          aria-label="Toggle menu"
        >
          {mobileOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="absolute top-[72px] left-0 w-full bg-parchment/[0.98] backdrop-blur-md border-b border-warm-sand shadow-lg md:hidden">
          <div className="section-container py-6 flex flex-col gap-4">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => handleNavClick(e, link.href)}
                className="font-body text-sm font-medium uppercase tracking-[0.08em] text-deep-forest py-2"
              >
                {link.label}
              </a>
            ))}
            <a
              href="#chapters"
              onClick={(e) => handleNavClick(e, '#chapters')}
              className="font-body text-sm font-medium uppercase tracking-[0.08em] bg-terracotta text-white px-7 py-3 rounded-full text-center mt-2"
            >
              Get the Book
            </a>
          </div>
        </div>
      )}
    </nav>
  );
}
