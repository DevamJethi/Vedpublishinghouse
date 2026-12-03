import React, { useState, useEffect } from 'react';
import { publisherConfig } from '../../publisher.config';
import { VedLogo } from './VedLogo';
import { Phone, Lock, Menu, X, ArrowRight } from 'lucide-react';

interface NavbarProps {
  onOpenAdmin: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenAdmin }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { label: 'Home', href: '#' },
    { label: 'Services', href: '#services' },
    { label: 'Process', href: '#process' },
    { label: 'Why Us', href: '#why-us' },
    { label: 'Contact', href: '#contact' },
  ];

  return (
    <header
      className={`sticky top-0 z-40 transition-all duration-300 ${
        isScrolled
          ? 'bg-white/95 backdrop-blur-md shadow-sm border-b border-slate-100 py-3'
          : 'bg-white border-b border-slate-100 py-4'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between gap-4">
          <a
            href="#"
            className="flex items-center group focus:outline-none focus:ring-2 focus:ring-brand-blue rounded-md"
            aria-label={`${publisherConfig.name} Home`}
          >
            <VedLogo size="lg" className="scale-[1.04]" />
          </a>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center gap-6 text-sm font-medium text-charcoal-700">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="hover:text-brand-blue transition-colors duration-150 py-1 font-medium"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Desktop Direct Actions (Phone & Submit CTA) */}
          <div className="hidden sm:flex items-center gap-3">
            <a
              href={publisherConfig.contact.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 px-3 py-2 text-xs font-semibold text-emerald-700 bg-emerald-50 hover:bg-emerald-100 border border-emerald-200 rounded-lg transition-colors"
              title="Chat with Dr. Haresh B. Dayatar on WhatsApp"
            >
              <Phone className="w-3.5 h-3.5" />
              <span>{publisherConfig.contact.phoneFormatted}</span>
            </a>

            <a
              href="#enquiry"
              className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-bold tracking-wide text-white bg-brand-blue hover:bg-brand-blueHover transition-all duration-200 shadow-lift hover:shadow-elevated rounded-lg"
            >
              <span>Publish Book</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </a>

            <button
              onClick={onOpenAdmin}
              className="text-slate-400 hover:text-slate-700 p-2 rounded-lg transition-colors border border-transparent hover:border-slate-200"
              title="Editorial Admin Portal"
              aria-label="Editorial Portal"
            >
              <Lock className="w-4 h-4" />
            </button>
          </div>

          {/* Mobile Menu & Quick Phone */}
          <div className="flex items-center gap-2 lg:hidden">
            <a
              href={`tel:${publisherConfig.contact.phone}`}
              className="sm:hidden p-2 text-emerald-600 bg-emerald-50 rounded-lg"
              title="Call Publisher"
            >
              <Phone className="w-4 h-4" />
            </a>

            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 text-charcoal-700 hover:text-charcoal-950 focus:outline-none focus:ring-2 focus:ring-brand-blue rounded-lg"
              aria-expanded={mobileMenuOpen}
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-t border-slate-100 bg-white px-4 pt-3 pb-6 mt-3 shadow-elevated">
          <nav className="flex flex-col space-y-2.5">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="text-base font-medium text-charcoal-800 hover:text-brand-blue py-1.5 border-b border-slate-50"
              >
                {link.label}
              </a>
            ))}
            <div className="pt-3 flex flex-col gap-2">
              <a
                href={publisherConfig.contact.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-semibold text-emerald-700 bg-emerald-50 border border-emerald-200 rounded-lg"
              >
                <Phone className="w-4 h-4" />
                <span>Call/WhatsApp: {publisherConfig.contact.phoneFormatted}</span>
              </a>
              <a
                href="#enquiry"
                onClick={() => setMobileMenuOpen(false)}
                className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 text-sm font-bold text-white bg-brand-blue hover:bg-brand-blueHover rounded-lg shadow-sm"
              >
                <span>Submit Your Manuscript</span>
                <ArrowRight className="w-4 h-4" />
              </a>
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenAdmin();
                }}
                className="w-full py-2 text-xs text-slate-500 hover:text-slate-800 flex items-center justify-center gap-1.5"
              >
                <Lock className="w-3.5 h-3.5" />
                <span>Publisher Admin Portal</span>
              </button>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
};
