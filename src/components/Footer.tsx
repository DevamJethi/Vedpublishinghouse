import React from 'react';
import { publisherConfig } from '../../publisher.config';
import { VedLogo } from './VedLogo';
import { Phone, Mail, Instagram, Lock } from 'lucide-react';

interface FooterProps {
  onOpenAdmin: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onOpenAdmin }) => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-white text-charcoal-800 border-t border-slate-200 pt-16 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Top Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-slate-100">
          
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-4">
            <VedLogo size="md" />
            
            <p className="text-xs sm:text-sm text-charcoal-600 leading-relaxed max-w-sm">
              {publisherConfig.description}
            </p>

            <div className="p-3 bg-slate-50 rounded-xl border border-slate-100 text-xs font-gujarati font-bold text-brand-blue">
              "{publisherConfig.sloganGujarati}"
            </div>
          </div>

          {/* Quick Navigation Links */}
          <div className="lg:col-span-2 space-y-3">
            <div className="text-xs font-bold uppercase tracking-wider text-charcoal-900">
              Navigation
            </div>
            <ul className="space-y-2 text-xs text-charcoal-600">
              <li><a href="#" className="hover:text-brand-blue transition-colors">Home</a></li>
              <li><a href="#services" className="hover:text-brand-blue transition-colors">Publishing Services</a></li>
              <li><a href="#why-us" className="hover:text-brand-blue transition-colors">Why Choose Us</a></li>
              <li><a href="#process" className="hover:text-brand-blue transition-colors">Publishing Roadmap</a></li>
              <li><a href="#enquiry" className="hover:text-brand-blue transition-colors">Submit Manuscript</a></li>
              <li><a href="#contact" className="hover:text-brand-blue transition-colors">Contact Directory</a></li>
            </ul>
          </div>

          {/* Services Column */}
          <div className="lg:col-span-3 space-y-3">
            <div className="text-xs font-bold uppercase tracking-wider text-charcoal-900">
              Core Services
            </div>
            <ul className="space-y-2 text-xs text-charcoal-600">
              {publisherConfig.services.map((srv) => (
                <li key={srv.id}>
                  <a href="#services" className="hover:text-brand-blue transition-colors flex items-center justify-between">
                    <span>{srv.name}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Column */}
          <div className="lg:col-span-3 space-y-3">
            <div className="text-xs font-bold uppercase tracking-wider text-charcoal-900">
              Contact Editorial Desk
            </div>
            <div className="text-xs text-charcoal-700 space-y-2">
              <div className="font-bold text-charcoal-900">
                {publisherConfig.director}
              </div>
              <div className="flex items-center gap-2">
                <Phone className="w-3.5 h-3.5 text-brand-blue" />
                <a href={`tel:${publisherConfig.contact.phone}`} className="hover:text-brand-blue font-semibold">
                  {publisherConfig.contact.phoneFormatted}
                </a>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="w-3.5 h-3.5 text-brand-blue" />
                <a href={`mailto:${publisherConfig.contact.email}`} className="hover:text-brand-blue">
                  {publisherConfig.contact.email}
                </a>
              </div>
              <div className="flex items-center gap-2 pt-1">
                <Instagram className="w-3.5 h-3.5 text-pink-600" />
                <a
                  href={publisherConfig.contact.social.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-pink-600 font-medium"
                >
                  @vedpublishinghouse
                </a>
              </div>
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
              onClick={() => alert('Privacy Policy: All manuscript inquiries and author details are kept strictly confidential. We never share or sell author manuscripts.')}
              className="hover:text-charcoal-900 transition-colors"
            >
              Privacy Policy
            </button>
            <button
              onClick={() => alert('Terms & Conditions: Authors retain 100% intellectual property ownership of their manuscripts and published works.')}
              className="hover:text-charcoal-900 transition-colors"
            >
              Terms & Conditions
            </button>
            <button
              onClick={onOpenAdmin}
              className="text-slate-400 hover:text-brand-blue flex items-center gap-1 transition-colors"
            >
              <Lock className="w-3 h-3" />
              <span>Publisher Portal</span>
            </button>
          </div>
        </div>

      </div>
    </footer>
  );
};
