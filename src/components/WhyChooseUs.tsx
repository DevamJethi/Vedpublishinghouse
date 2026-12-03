import React from 'react';
import { Banknote, Clock, UserCheck, ShieldCheck, Award, BookOpen } from 'lucide-react';
import { publisherConfig } from '../../publisher.config';

export const WhyChooseUs: React.FC = () => {
  const benefits = [
    {
      title: "Affordable & Fair Pricing",
      desc: "High quality publishing, printing, and binding made accessible for professors, researchers, debut authors, and students without hidden charges.",
      icon: <Banknote className="w-6 h-6 text-brand-blue" />,
      tag: "Cost Effective",
    },
    {
      title: "Guaranteed On-Time Delivery",
      desc: "We strictly observe your academic submission timelines, university deadlines, and book launch dates with precision logistics.",
      icon: <Clock className="w-6 h-6 text-brand-blue" />,
      tag: "Punctual Delivery",
    },
    {
      title: "Personalized Author Mentorship",
      desc: "Direct guidance throughout the writing, proofreading, typesetting, and printing journey led personally by Dr. Haresh B. Dayatar.",
      icon: <UserCheck className="w-6 h-6 text-brand-blue" />,
      tag: "Direct Support",
    },
    {
      title: "100% Author Ownership",
      desc: "You retain total legal rights, copyright, and royalties. We never hold your intellectual property hostage.",
      icon: <ShieldCheck className="w-6 h-6 text-brand-blue" />,
      tag: "100% Rights",
    },
    {
      title: "Government ISBN Assignment",
      desc: "Official 13-digit ISBN allocation, barcode creation, and catalog deposit ensuring your book is universally recognized.",
      icon: <Award className="w-6 h-6 text-brand-blue" />,
      tag: "Official Registry",
    },
    {
      title: "Archival Printing & Binding",
      desc: "Smyth sewn hardbounds, gold foil embossing, and crisp printing crafted to preserve your research and literature for decades.",
      icon: <BookOpen className="w-6 h-6 text-brand-blue" />,
      tag: "Premium Quality",
    },
  ];

  return (
    <section id="why-us" className="py-16 md:py-24 bg-white border-b border-slate-100 relative overflow-hidden">
      {/* Decorative Dot Matrix in corner */}
      <div className="absolute top-10 right-10 dot-grid-cyan w-24 h-24 opacity-40 pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 py-1 px-3 bg-blue-50 text-brand-blue text-xs font-bold rounded-full mb-3">
            <span>WHY CHOOSE VED PUBLISHING</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-charcoal-900 tracking-tight">
            Publishing support built around <br />
            <span className="text-brand-blue">your work and your rights.</span>
          </h2>
          <p className="mt-4 text-base text-charcoal-600 leading-relaxed">
            {publisherConfig.name} brings uncompromising academic rigor, artisanal book craft, and sincere author collaboration to every project we undertake.
          </p>
        </div>

        {/* Benefits Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {benefits.map((item, index) => (
            <div
              key={index}
              className="p-7 rounded-2xl bg-slate-50 hover:bg-white border border-slate-200 hover:border-brand-blue/30 shadow-subtle hover:shadow-lift transition-all duration-300 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-5">
                  <div className="w-12 h-12 rounded-xl bg-white border border-slate-200 flex items-center justify-center shadow-sm">
                    {item.icon}
                  </div>
                  <span className="text-[11px] font-bold text-brand-blue bg-blue-50 px-2.5 py-1 rounded-full">
                    {item.tag}
                  </span>
                </div>

                <h3 className="font-serif text-lg font-bold text-charcoal-800 mb-2">
                  {item.title}
                </h3>

                <p className="text-xs sm:text-sm text-charcoal-600 leading-relaxed">
                  {item.desc}
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-slate-200/60 flex items-center justify-between text-[11px] text-slate-500 font-medium">
                <span>Ved Publishing House Guarantee</span>
                <span className="text-emerald-600 font-bold">Verified</span>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
