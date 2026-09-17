import React, { useState } from 'react';
import { Plus, Minus } from 'lucide-react';
import { publisherConfig } from '../../publisher.config';

export const FAQ: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const faqs = [
    {
      q: 'How do I submit my book to Aethelgard & Holt?',
      a: 'You can submit your work through our online Publishing Enquiry Dossier above. We ask for basic contact details, your manuscript summary, approximate word count, and current status. Our acquisitions team reviews every dossier and responds within two business days.',
    },
    {
      q: 'Do I need a fully completed manuscript to enquire?',
      a: 'Not necessarily. While complete manuscripts allow for immediate structural evaluation, we regularly review book proposals, sample chapters, and detailed outlines—especially for non-fiction, academic monographs, and multi-volume series.',
    },
    {
      q: 'What genres do you publish?',
      a: `We publish across a wide spectrum of literary and commercial categories, including Literary Fiction, Memoirs, Essays, History, Philosophy, Science Fiction, Poetry, and Children's Literature. We seek works distinguished by strong voice, thoughtful narrative, or rigorous scholarship.`,
    },
    {
      q: 'Do you provide professional editing and proofreading?',
      a: 'Yes. Every project undergoes developmental editing, line editing, and rigorous copyediting according to the Chicago Manual of Style. Our veteran editors work closely with you to refine your syntax, pacing, and argument while honoring your authentic voice.',
    },
    {
      q: 'Do you design custom book covers and interior layouts?',
      a: 'All book typography and cover artwork are created completely custom by our senior art directors. We never use generic templates or algorithmic design generators. You receive multiple bespoke cover concepts and interior sample spreads.',
    },
    {
      q: 'Can you publish both print editions and e-books?',
      a: 'Yes. We engineer simultaneous release formats: archival hardcover with foil-stamped cloth bindings and dust jackets, trade paperbacks, and meticulously validated digital editions (Kindle, ePub) formatted for seamless rendering across all e-readers.',
    },
    {
      q: 'What distribution channels do you provide?',
      a: 'We distribute via Ingram, Baker & Taylor, Amazon, Barnes & Noble, Bookshop.org, and an extensive network of independent booksellers and university libraries across 36 countries, ensuring your book can be ordered anywhere worldwide.',
    },
    {
      q: 'How long does the complete publishing journey take?',
      a: 'Depending on the depth of editing required and printing specifications, our typical publication timeline ranges from 90 to 150 days. We maintain transparent milestone schedules from initial draft through book launch.',
    },
    {
      q: 'Do I retain the rights and intellectual property to my book?',
      a: 'Yes, unequivocally. You retain 100% of your copyright, subsidiary rights, foreign translation rights, and film/audio adaptation potential. We believe an author should never surrender ownership of their life\'s work.',
    },
  ];

  const toggleFaq = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section id="faq" className="py-20 md:py-32 bg-white border-b border-parchment-200">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Eyebrow & Title */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 py-1 px-3 bg-parchment-100 border border-parchment-300 text-charcoal-700 text-xs font-medium tracking-widest uppercase rounded-sm mb-4">
            Author Guidance
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-normal text-charcoal-950 mb-4">
            Frequently Asked Questions
          </h2>
          <p className="text-sm sm:text-base text-charcoal-600">
            Clear, honest answers regarding our acquisitions policy, rights preservation, production standards, and global reach.
          </p>
        </div>

        {/* Accordion List */}
        <div className="divide-y divide-parchment-200 border-y border-parchment-200">
          {faqs.map((faq, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div key={idx} className="py-6 transition-colors">
                <button
                  type="button"
                  onClick={() => toggleFaq(idx)}
                  className="w-full flex items-center justify-between text-left focus:outline-none group"
                  aria-expanded={isOpen}
                >
                  <span className="font-serif text-lg sm:text-xl font-bold text-charcoal-900 group-hover:text-editorial-crimson transition-colors pr-4">
                    {faq.q}
                  </span>
                  <div className="w-8 h-8 rounded-full border border-parchment-300 flex items-center justify-center shrink-0 text-charcoal-500 group-hover:border-editorial-crimson group-hover:text-editorial-crimson transition-colors">
                    {isOpen ? <Minus className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                  </div>
                </button>

                {isOpen && (
                  <div className="mt-4 pr-12 text-sm sm:text-base text-charcoal-600 leading-relaxed animate-fade-up">
                    <p>{faq.a}</p>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Additional query prompt */}
        <div className="mt-12 text-center text-xs sm:text-sm text-charcoal-600">
          Have an inquiry not answered here? Reach our submissions editor directly at{' '}
          <a
            href={`mailto:${publisherConfig.contact.submissionsEmail}`}
            className="text-editorial-crimson font-medium underline underline-offset-4 hover:text-editorial-burgundy"
          >
            {publisherConfig.contact.submissionsEmail}
          </a>
        </div>

      </div>
    </section>
  );
};
