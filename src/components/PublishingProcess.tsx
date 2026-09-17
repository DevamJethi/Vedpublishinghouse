import React from 'react';

export const PublishingProcess: React.FC = () => {
  const steps = [
    {
      step: '01',
      title: 'Submit Your Manuscript',
      subtitle: 'Intake & Registration',
      desc: 'Complete our multi-step enquiry dossier and provide your manuscript draft, synopsis, and author goals.',
    },
    {
      step: '02',
      title: 'Initial Review',
      subtitle: 'Editorial Assessment',
      desc: 'Our acquisitions board evaluates the premise, market positioning, narrative voice, and genre viability.',
    },
    {
      step: '03',
      title: 'Discussion & Roadmap',
      subtitle: 'Consultation Session',
      desc: 'A dedicated editor convenes with you to review editorial recommendations, timeline estimates, and rights.',
    },
    {
      step: '04',
      title: 'Editing & Design',
      subtitle: 'Craft & Refinement',
      desc: 'Rigorous developmental editing, proofreading, bespoke interior typography, and gallery-level cover art creation.',
    },
    {
      step: '05',
      title: 'Publishing & Press',
      subtitle: 'Archival Production',
      desc: 'ISBN registration, legal deposit filing, digital ePub validation, and fine-binding hardcover/paperback printing.',
    },
    {
      step: '06',
      title: 'Distribution',
      subtitle: 'Global Availability',
      desc: 'Catalog integration into Ingram, Barnes & Noble, Bookshop.org, and Amazon, reaching bookstores across 36 countries.',
    },
  ];

  return (
    <section id="process" className="py-20 md:py-32 bg-parchment-50 border-b border-parchment-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Eyebrow & Headline */}
        <div className="flex items-center gap-3 mb-4">
          <span className="text-xs uppercase tracking-[0.25em] font-semibold text-editorial-crimson">
            04 &bull; The Publishing Journey
          </span>
          <div className="h-[1px] bg-parchment-300 w-16"></div>
        </div>

        <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-normal text-charcoal-950 mb-6">
          From Concept to Global Bookstore Shelves
        </h2>

        <p className="text-sm sm:text-base text-charcoal-600 max-w-2xl mb-16">
          A disciplined, six-stage editorial methodology designed to bring clarity, velocity, and craftsmanship to every published volume.
        </p>

        {/* Desktop Horizontal Timeline / Mobile Vertical Timeline */}
        <div className="relative">
          {/* Connecting Line (Desktop) */}
          <div className="hidden lg:block absolute top-7 left-8 right-8 h-[2px] bg-parchment-300 z-0" aria-hidden="true" />

          {/* Grid of Steps */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-8 relative z-10">
            {steps.map((item, index) => (
              <div key={item.step} className="flex flex-col relative group">
                
                {/* Step Marker */}
                <div className="flex items-center gap-4 lg:flex-col lg:items-start mb-4">
                  <div className="w-14 h-14 rounded-full bg-parchment-50 border-2 border-charcoal-900 group-hover:border-editorial-crimson group-hover:bg-editorial-crimson transition-all duration-200 flex items-center justify-center shrink-0 shadow-sm">
                    <span className="font-serif font-bold text-lg text-charcoal-900 group-hover:text-parchment-50 transition-colors">
                      {item.step}
                    </span>
                  </div>

                  {/* Step Subtitle */}
                  <span className="text-[11px] uppercase tracking-wider font-semibold text-editorial-crimson font-sans">
                    {item.subtitle}
                  </span>
                </div>

                {/* Step Title */}
                <h3 className="font-serif text-lg font-bold text-charcoal-900 mb-2">
                  {item.title}
                </h3>

                {/* Step Description */}
                <p className="text-xs text-charcoal-600 leading-relaxed">
                  {item.desc}
                </p>

                {/* Vertical Divider for Mobile */}
                {index < steps.length - 1 && (
                  <div className="lg:hidden h-6 w-[2px] bg-parchment-300 ml-7 my-2" aria-hidden="true" />
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Timeline Bottom Guarantee */}
        <div className="mt-16 text-center text-xs text-charcoal-500 font-serif italic border-t border-parchment-200 pt-8">
          Average timeline from finalized manuscript to worldwide distribution: 90 to 120 days.
        </div>

      </div>
    </section>
  );
};
