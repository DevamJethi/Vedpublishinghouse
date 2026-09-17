import React, { useState, useEffect } from 'react';
import { publisherConfig } from '../../publisher.config';
import { Menu, X, Lock } from 'lucide-react';

interface NavbarProps {
  onOpenAdmin: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenAdmin }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 30);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { label: 'About', href: '#about' },
    { label: 'Services', href: '#services' },
    { label: 'Why Choose Us', href: '#why-us' },
    { label: 'Process', href: '#process' },
    { label: 'FAQ', href: '#faq' },
    { label: 'Contact', href: '#contact' },
  ];

  return (
    <header
      className={`sticky top-0 z-40 transition-all duration-300 ${
        isScrolled
          ? 'bg-parchment-50/95 backdrop-blur-md shadow-subtle border-b border-parchment-300 py-3.5'
          : 'bg-parchment-50 border-b border-parchment-200 py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Logo & Publisher Name */}
          <a
            href="#"
            className="flex items-center gap-3.5 group focus:outline-none"
            aria-label={`${publisherConfig.name} Home`}
          >
            {/* Publisher Monogram Mark */}
            <div className="w-10 h-10 rounded-sm bg-editorial-crimson flex items-center justify-center text-parchment-50 shadow-sm transition-transform duration-200 group-hover:scale-105">
              <span className="font-serif font-bold text-lg tracking-wider">A&H</span>
            </div>
            <div className="flex flex-col">
              <span className="font-serif font-bold text-lg sm:text-xl tracking-tight text-charcoal-950 group-hover:text-editorial-crimson transition-colors">
                {publisherConfig.shortName}
              </span>
              <span className="text-[10px] uppercase tracking-[0.25em] text-charcoal-500 font-medium -mt-0.5">
                Publishers &bull; Est. {publisherConfig.foundedYear}
              </span>
            </div>
          </a>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center gap-7 text-sm font-medium text-charcoal-700">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="hover:text-editorial-crimson transition-colors duration-150 py-1 border-b border-transparent hover:border-editorial-crimson text-sm"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Desktop Right CTAs */}
          <div className="hidden lg:flex items-center gap-4">
            <button
              onClick={onOpenAdmin}
              className="text-charcoal-500 hover:text-charcoal-900 text-xs flex items-center gap-1.5 px-2.5 py-1.5 rounded transition-colors border border-transparent hover:border-parchment-300"
              title="Publisher Admin Portal"
              aria-label="Publisher Admin Portal"
            >
              <Lock className="w-3.5 h-3.5" />
              <span>Portal</span>
            </button>

            <a
              href="#enquiry"
              className="inline-flex items-center justify-center px-5 py-2.5 text-xs font-semibold tracking-wider uppercase text-parchment-50 bg-editorial-crimson hover:bg-editorial-burgundy transition-all duration-200 shadow-sm rounded-sm"
            >
              Submit Your Manuscript
            </a>
          </div>

          {/* Mobile Menu Button */}
          <div className="flex items-center gap-2 lg:hidden">
            <button
              onClick={onOpenAdmin}
              className="text-charcoal-500 p-2"
              title="Admin Portal"
              aria-label="Admin Portal"
            >
              <Lock className="w-4 h-4" />
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 text-charcoal-700 hover:text-charcoal-950 focus:outline-none focus:ring-2 focus:ring-editorial-crimson"
              aria-expanded={mobileMenuOpen}
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-t border-parchment-200 bg-parchment-50 px-4 pt-4 pb-6 mt-3 shadow-lift">
          <nav className="flex flex-col space-y-3">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="text-base font-medium text-charcoal-800 hover:text-editorial-crimson py-2 border-b border-parchment-100"
              >
                {link.label}
              </a>
            ))}
            <div className="pt-2">
              <a
                href="#enquiry"
                onClick={() => setMobileMenuOpen(false)}
                className="w-full inline-flex items-center justify-center px-4 py-3 text-sm font-semibold tracking-wider uppercase text-parchment-50 bg-editorial-crimson hover:bg-editorial-burgundy transition-colors text-center rounded-sm"
              >
                Submit Your Manuscript
              </a>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
};
