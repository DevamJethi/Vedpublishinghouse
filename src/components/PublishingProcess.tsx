import React from 'react';
import { ArrowRight } from 'lucide-react';

export const PublishingProcess: React.FC = () => {
  const steps = [
    {
      step: '01',
      title: 'Submit Details',
      subtitle: 'Author Intake',
      desc: 'Fill our simple client publishing form with your manuscript synopsis, page count, and goals.',
    },
    {
      step: '02',
      title: 'Consultation',
      subtitle: 'Editorial Review',
      desc: 'Connect with Dr. Haresh B. Dayatar to align on paper grade, binding style, format, and cost.',
    },
    {
      step: '03',
      title: 'Design & Layout',
      subtitle: 'Art & Typography',
      desc: 'Custom jacket artwork, aesthetic interior typesetting, and proof generation in Gujarati/English.',
    },
    {
      step: '04',
      title: 'ISBN Assignment',
      subtitle: 'Legal Certification',
      desc: 'Official 13-digit ISBN registration and barcode allocation preserving 100% of your copyright.',
    },
    {
      step: '05',
      title: 'HD Print & Binding',
      subtitle: 'Master Press Run',
      desc: 'Flawless digital/offset printing paired with durable smyth-sewn or hardcover thermal binding.',
    },
    {
      step: '06',
      title: 'Timely Delivery',
      subtitle: 'Safe Dispatch',
      desc: 'Your finished books or bound academic project copies delivered securely to your address.',
    },
  ];

  return (
    <section id="process" className="py-16 md:py-24 bg-slate-50 border-b border-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 py-1 px-3 bg-blue-50 text-brand-blue text-xs font-bold rounded-full mb-3">
            <span>THE PUBLISHING ROADMAP</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-charcoal-900 tracking-tight">
            How Your Idea Becomes a Published Book
          </h2>
          <p className="mt-3 text-sm sm:text-base text-charcoal-600 leading-relaxed">
            A clear, transparent 6-stage process ensuring your book or thesis is produced with absolute excellence and delivered on time.
          </p>
        </div>

        {/* Timeline Steps Grid */}
        <div className="relative">
          {/* Desktop connecting line */}
          <div className="hidden lg:block absolute top-7 left-12 right-12 h-[2px] bg-slate-200 z-0" aria-hidden="true" />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-6 relative z-10">
            {steps.map((item, index) => (
              <div
                key={item.step}
                className="bg-white p-5 rounded-2xl border border-slate-200 shadow-subtle hover:shadow-lift transition-all group flex flex-col justify-between"
              >
                <div>
                  {/* Step Badge */}
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-11 h-11 rounded-xl bg-blue-50 border border-blue-100 group-hover:bg-brand-blue group-hover:text-white transition-colors flex items-center justify-center font-bold text-brand-blue text-sm shadow-sm">
                      {item.step}
                    </div>
                    <span className="text-[10px] uppercase font-bold tracking-wider text-charcoal-400">
                      Step {index + 1}
                    </span>
                  </div>

                  <h3 className="font-serif text-base font-bold text-charcoal-900 mb-2">
                    {item.title}
                  </h3>

                  <p className="text-xs text-charcoal-500 leading-relaxed">
                    {item.desc}
                  </p>
                </div>

                <div className="mt-4 pt-3 border-t border-slate-100 text-[10px] font-semibold text-slate-400 uppercase tracking-wider">
                  {item.subtitle}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Process Bottom CTA Banner */}
        <div className="mt-14 p-6 bg-white rounded-2xl border border-slate-200 shadow-subtle flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="text-center sm:text-left">
            <h4 className="font-serif text-lg font-bold text-charcoal-900">
              Ready to start your book publishing journey?
            </h4>
            <p className="text-xs text-charcoal-500 mt-1">
              Submit your manuscript or discuss requirements directly with our team.
            </p>
          </div>

          <a
            href="#enquiry"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-brand-blue hover:bg-brand-blueHover text-white text-xs font-bold transition-colors shadow-sm shrink-0"
          >
            <span>Start Publication Now</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </a>
        </div>

      </div>
    </section>
  );
};
