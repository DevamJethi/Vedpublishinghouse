import React from 'react';
import { publisherConfig } from '../../publisher.config';
import {
  BookOpenCheck,
  Printer,
  ShieldCheck,
  GraduationCap,
  Palette,
  ArrowRight,
  CheckCircle2,
} from 'lucide-react';

export const Services: React.FC = () => {
  const getIcon = (iconName: string) => {
    const props = { className: 'w-6 h-6 text-brand-blue' };
    switch (iconName) {
      case 'BookOpenCheck':
        return <BookOpenCheck {...props} />;
      case 'Printer':
        return <Printer {...props} />;
      case 'ShieldCheck':
        return <ShieldCheck {...props} />;
      case 'GraduationCap':
        return <GraduationCap {...props} />;
      case 'Palette':
        return <Palette {...props} />;
      default:
        return <BookOpenCheck {...props} />;
    }
  };

  return (
    <section id="services" className="py-16 md:py-24 bg-slate-50 border-b border-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-14 gap-6">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className="w-2 h-2 rounded-full bg-brand-blue"></span>
              <span className="text-xs uppercase tracking-widest font-bold text-brand-blue">
                અમારી સેવાઓ &bull; OUR SERVICES
              </span>
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-charcoal-900">
              Everything your book needs <br />
              <span className="text-brand-blue">in one reliable place.</span>
            </h2>
          </div>
          <p className="text-charcoal-600 max-w-md text-sm sm:text-base leading-relaxed">
            Everything your book, academic project, or thesis requires under one reliable editorial umbrella—guaranteed quality, official ISBN, and transparent costs.
          </p>
        </div>

        {/* 5 Poster Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {publisherConfig.services.map((service, index) => (
            <div
              key={service.id}
              className={`group bg-white p-7 rounded-2xl border border-slate-200 hover:border-brand-blue/40 shadow-subtle hover:shadow-lift transition-all duration-300 flex flex-col justify-between relative overflow-hidden ${
                index === 0 ? 'md:col-span-2 lg:col-span-1 border-blue-100 bg-gradient-to-b from-blue-50/30 to-white' : ''
              }`}
            >
              {/* Card Header */}
              <div>
                <div className="flex items-center justify-between mb-5">
                  <div className="w-12 h-12 rounded-xl bg-blue-50 border border-blue-100 flex items-center justify-center group-hover:scale-110 group-hover:bg-brand-blue group-hover:text-white transition-all duration-300">
                    <div className="group-hover:[&>svg]:text-white transition-colors">
                      {getIcon(service.icon)}
                    </div>
                  </div>
                  {service.badge && (
                    <span className="text-[11px] font-bold px-2.5 py-1 rounded-full bg-slate-100 text-charcoal-700 group-hover:bg-brand-blueLight group-hover:text-brand-blue transition-colors">
                      {service.badge}
                    </span>
                  )}
                </div>

                <h3 className="font-serif text-xl font-bold text-charcoal-900 mb-3 group-hover:text-brand-blue transition-colors">
                  {service.name}
                </h3>

                <p className="text-xs text-charcoal-500 leading-relaxed">
                  {service.detailedDescription}
                </p>
              </div>

              {/* Card Footer Action */}
              <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between text-xs">
                <span className="flex items-center gap-1.5 text-emerald-600 font-medium">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  Available Now
                </span>
                <a
                  href="#enquiry"
                  className="font-bold text-brand-blue hover:text-brand-blueHover flex items-center gap-1 group-hover:translate-x-0.5 transition-transform"
                >
                  <span>Select</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          ))}

          {/* 6th Callout Card: Dr. Haresh Mentorship & Consultation */}
          <div className="bg-brand-darkBlue text-white p-7 rounded-2xl flex flex-col justify-between relative overflow-hidden shadow-lift">
            <div className="absolute top-0 right-0 w-24 h-24 bg-brand-yellow/20 rounded-full blur-2xl pointer-events-none"></div>
            
            <div>
              <div className="w-12 h-12 rounded-xl bg-white/10 flex items-center justify-center mb-5 text-brand-yellow">
                <BookOpenCheck className="w-6 h-6" />
              </div>
              <h3 className="font-serif text-xl font-bold mb-2">
                Personalized Author Consultation
              </h3>
              <p className="text-xs text-slate-300 leading-relaxed mb-4">
                Discuss your book idea, word count, paper preferences, or university thesis format directly with <strong>Dr. Haresh B. Dayatar</strong>.
              </p>
              <div className="p-3 bg-white/10 rounded-lg border border-white/10 text-xs font-semibold text-white">
                📞 {publisherConfig.contact.phoneFormatted}
              </div>
            </div>

            <div className="mt-6 pt-4 border-t border-white/10">
              <a
                href={publisherConfig.contact.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-lg bg-brand-yellow hover:bg-brand-yellowHover text-charcoal-950 font-bold text-xs transition-colors"
              >
                <span>WhatsApp Consultation</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};
