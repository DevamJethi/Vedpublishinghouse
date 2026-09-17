import React from 'react';
import { publisherConfig } from '../../publisher.config';

interface FooterProps {
  onOpenAdmin: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onOpenAdmin }) => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-white text-charcoal-800 border-t border-parchment-300 pt-16 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Top Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-parchment-200">
          
          {/* Brand Col */}
          <div className="lg:col-span-4 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-sm bg-editorial-crimson flex items-center justify-center text-parchment-50 shadow-sm">
                <span className="font-serif font-bold text-base tracking-wider">A&H</span>
              </div>
              <div className="font-serif font-bold text-xl text-charcoal-950">
                {publisherConfig.name}
              </div>
            </div>
            <p className="text-xs sm:text-sm text-charcoal-600 leading-relaxed max-w-sm">
              {publisherConfig.description}
            </p>
            <div className="text-[11px] text-charcoal-500 font-mono uppercase tracking-wider">
              Independent Publishers &bull; Est. {publisherConfig.foundedYear}
            </div>
          </div>

          {/* Nav Links Col */}
          <div className="lg:col-span-2 space-y-3">
            <div className="text-xs font-semibold uppercase tracking-wider text-charcoal-900 font-sans">
              Navigation
            </div>
            <ul className="space-y-2 text-xs text-charcoal-600">
              <li><a href="#about" className="hover:text-editorial-crimson transition-colors">About the Press</a></li>
              <li><a href="#services" className="hover:text-editorial-crimson transition-colors">Publishing Services</a></li>
              <li><a href="#why-us" className="hover:text-editorial-crimson transition-colors">Why Choose Us</a></li>
              <li><a href="#process" className="hover:text-editorial-crimson transition-colors">Publishing Process</a></li>
              <li><a href="#enquiry" className="hover:text-editorial-crimson transition-colors">Submit Manuscript</a></li>
              <li><a href="#faq" className="hover:text-editorial-crimson transition-colors">Frequently Asked</a></li>
              <li><a href="#contact" className="hover:text-editorial-crimson transition-colors">Editorial Directory</a></li>
            </ul>
          </div>

          {/* Publishing Services Col */}
          <div className="lg:col-span-3 space-y-3">
            <div className="text-xs font-semibold uppercase tracking-wider text-charcoal-900 font-sans">
              Editorial Services
            </div>
            <ul className="space-y-2 text-xs text-charcoal-600">
              {publisherConfig.services.slice(0, 6).map((srv) => (
                <li key={srv.id}>
                  <a href="#services" className="hover:text-editorial-crimson transition-colors">
                    {srv.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Col */}
          <div className="lg:col-span-3 space-y-3">
            <div className="text-xs font-semibold uppercase tracking-wider text-charcoal-900 font-sans">
              Submissions Office
            </div>
            <p className="text-xs text-charcoal-600 leading-relaxed">
              {publisherConfig.contact.address.line1}<br />
              {publisherConfig.contact.address.city}, {publisherConfig.contact.address.state} {publisherConfig.contact.address.postalCode}
            </p>
            <div className="text-xs text-charcoal-600 pt-1">
              <strong>Acquisitions:</strong><br />
              <a href={`mailto:${publisherConfig.contact.submissionsEmail}`} className="text-editorial-crimson hover:underline">
                {publisherConfig.contact.submissionsEmail}
              </a>
            </div>
            <div className="text-xs text-charcoal-600">
              <strong>Telephone:</strong><br />
              <span>{publisherConfig.contact.phone}</span>
            </div>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-charcoal-500">
          <div>
            &copy; {currentYear} {publisherConfig.name}. All rights reserved.
          </div>

          <div className="flex items-center gap-6">
            <button
              onClick={() => alert('Privacy Policy: All manuscript inquiries and personal contact records are kept strictly confidential under non-disclosure obligations. We never sell or distribute author data.')}
              className="hover:text-charcoal-900 transition-colors"
            >
              Privacy Policy
            </button>
            <button
              onClick={() => alert('Terms & Conditions: Authors retain 100% intellectual property ownership of their manuscripts and published works. Inquiries submitted via this portal do not transfer any rights.')}
              className="hover:text-charcoal-900 transition-colors"
            >
              Terms & Conditions
            </button>
            <button
              onClick={onOpenAdmin}
              className="text-charcoal-400 hover:text-editorial-crimson font-mono transition-colors"
            >
              Staff Portal
            </button>
          </div>
        </div>

      </div>
    </footer>
  );
};
