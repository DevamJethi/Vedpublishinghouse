import React from 'react';
import { publisherConfig } from '../../publisher.config';
import {
  BookOpenCheck,
  Feather,
  Columns3,
  Palette,
  ShieldCheck,
  Printer,
  Globe,
  UserCheck,
  Megaphone,
  ArrowUpRight,
} from 'lucide-react';

export const Services: React.FC = () => {
  // Map icon names to Lucide components
  const getIcon = (iconName: string) => {
    const props = { className: 'w-5 h-5 text-editorial-crimson stroke-[1.5]' };
    switch (iconName) {
      case 'BookOpenCheck':
        return <BookOpenCheck {...props} />;
      case 'Feather':
        return <Feather {...props} />;
      case 'Columns3':
        return <Columns3 {...props} />;
      case 'Palette':
        return <Palette {...props} />;
      case 'ShieldCheck':
        return <ShieldCheck {...props} />;
      case 'Printer':
        return <Printer {...props} />;
      case 'Globe':
        return <Globe {...props} />;
      case 'UserCheck':
        return <UserCheck {...props} />;
      case 'Megaphone':
        return <Megaphone {...props} />;
      default:
        return <BookOpenCheck {...props} />;
    }
  };

  return (
    <section id="services" className="py-20 md:py-32 bg-parchment-50 border-b border-parchment-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Eyebrow & Headline */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div>
            <div className="flex items-center gap-3 mb-3">
              <span className="text-xs uppercase tracking-[0.25em] font-semibold text-editorial-crimson">
                02 &bull; Publishing Services
              </span>
              <div className="h-[1px] bg-parchment-300 w-16"></div>
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-normal text-charcoal-950">
              End-to-End Architectural Bookcraft
            </h2>
          </div>
          <p className="text-sm sm:text-base text-charcoal-600 max-w-md">
            Whether you require comprehensive turnkey publication or targeted developmental editing, our services are calibrated to the highest standards of the publishing trade.
          </p>
        </div>

        {/* Editorial 3-Column Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px bg-parchment-300 border border-parchment-300">
          {publisherConfig.services.map((service, index) => (
            <div
              key={service.id}
              className="bg-parchment-50 p-8 sm:p-10 flex flex-col justify-between group hover:bg-white transition-all duration-300 relative"
            >
              <div>
                {/* Header: Icon & Number */}
                <div className="flex items-center justify-between mb-6">
                  <div className="p-2.5 bg-parchment-100 border border-parchment-200 rounded-sm group-hover:border-editorial-crimson/30 transition-colors">
                    {getIcon(service.icon)}
                  </div>
                  <span className="text-xs font-mono text-charcoal-400">
                    0{index + 1}
                  </span>
                </div>

                {/* Service Title */}
                <h3 className="font-serif text-xl sm:text-2xl font-bold text-charcoal-900 mb-3 group-hover:text-editorial-crimson transition-colors">
                  {service.name}
                </h3>

                {/* Short Description */}
                <p className="text-xs sm:text-sm text-charcoal-600 leading-relaxed">
                  {service.shortDescription}
                </p>
              </div>

              {/* Bottom Details link */}
              <div className="mt-8 pt-6 border-t border-parchment-200/80 flex items-center justify-between text-xs font-medium text-charcoal-500 group-hover:text-charcoal-900 transition-colors">
                <a
                  href="#enquiry"
                  className="inline-flex items-center gap-1 hover:text-editorial-crimson"
                >
                  <span>Request for your book</span>
                  <ArrowUpRight className="w-3.5 h-3.5 opacity-60 group-hover:opacity-100 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
                </a>
              </div>
            </div>
          ))}
        </div>

        {/* Bespoke Advisory Notice */}
        <div className="mt-12 p-6 sm:p-8 bg-parchment-100 border border-parchment-300 flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="space-y-1 text-center sm:text-left">
            <div className="font-serif font-bold text-lg text-charcoal-900">
              Unsure which publishing tier matches your manuscript?
            </div>
            <div className="text-xs sm:text-sm text-charcoal-600">
              Our acquisitions desk evaluates your manuscript sample free of charge before any formal commitment.
            </div>
          </div>
          <a
            href="#enquiry"
            className="shrink-0 px-6 py-3 text-xs font-semibold uppercase tracking-wider text-parchment-50 bg-charcoal-900 hover:bg-editorial-crimson transition-colors rounded-sm"
          >
            Submit for Editorial Evaluation
          </a>
        </div>

      </div>
    </section>
  );
};
