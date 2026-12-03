import React, { useState } from 'react';
import { Plus, Minus, HelpCircle } from 'lucide-react';

export const FAQ: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const faqs = [
    {
      q: 'How do I submit my book?',
      a: 'You can submit your details and synopsis directly through our online client publishing form above. Once submitted, your details are immediately emailed to our editorial desk (vedpublishinghouse@gmail.com). Dr. Haresh B. Dayatar and our team will review your proposal and contact you within 24 hours via WhatsApp or Phone.',
    },
    {
      q: 'Will my book receive an official ISBN?',
      a: 'Yes, absolutely. We provide official 13-digit ISBN assignment, barcode generation, and legal catalog registration for books published under Ved Publishing House.',
    },
    {
      q: 'Can I print thesis and project reports?',
      a: 'Yes. We specialize in university-standard thesis printing, dissertation binding, and project reports with premium golden foil embossing, durable hardbounds, and archival paper satisfying UGC and university guidelines.',
    },
    {
      q: 'કઈ ભાષાઓમાં પુસ્તક પ્રકાશિત થઈ શકે છે? (Which languages are supported?)',
      a: 'We actively publish and format books in Gujarati (ગુજરાતી), English, Hindi (हिन्दी), Sanskrit (संस्कृतम्), and bilingual/multilingual editions.',
    },
    {
      q: 'What is the printing and binding quality?',
      a: 'We utilize state-of-the-art high-definition digital and offset printing presses. For binding, we offer reinforced smyth-sewn bookbinding, thermal perfect binding, and deluxe hardbound covers with long-lasting shelf life.',
    },
    {
      q: 'Do I retain 100% rights?',
      a: 'Yes, 100%. Under Ved Publishing House, you maintain total intellectual property, author copyright, and royalties over your book and research work.',
    },
  ];

  const toggleFaq = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section id="faq" className="py-16 md:py-24 bg-white border-b border-slate-100">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 py-1 px-3 bg-blue-50 text-brand-blue text-xs font-bold rounded-full mb-3">
            <HelpCircle className="w-3.5 h-3.5" />
            <span>FREQUENTLY ASKED QUESTIONS</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-charcoal-900 tracking-tight">
            Everything You Need to Know
          </h2>
          <p className="mt-3 text-sm text-charcoal-600">
            Clear answers to common questions about publishing, printing, ISBN, and thesis formatting.
          </p>
        </div>

        {/* Accordion List */}
        <div className="space-y-4">
          {faqs.map((faq, index) => {
            const isOpen = openIndex === index;
            return (
              <div
                key={index}
                className={`border rounded-2xl transition-all duration-200 overflow-hidden ${
                  isOpen ? 'bg-slate-50 border-brand-blue/30 shadow-subtle' : 'bg-white border-slate-200'
                }`}
              >
                <button
                  type="button"
                  onClick={() => toggleFaq(index)}
                  className="w-full text-left p-5 flex items-center justify-between gap-4 focus:outline-none"
                  aria-expanded={isOpen}
                >
                  <span className="font-serif font-bold text-base sm:text-lg text-charcoal-900 leading-snug">
                    {faq.q}
                  </span>
                  <div
                    className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 transition-colors ${
                      isOpen ? 'bg-brand-blue text-white' : 'bg-slate-100 text-charcoal-600'
                    }`}
                  >
                    {isOpen ? <Minus className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                  </div>
                </button>

                {isOpen && (
                  <div className="px-5 pb-5 pt-1 text-sm text-charcoal-600 leading-relaxed border-t border-slate-200/60 animate-fade-up">
                    {faq.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
