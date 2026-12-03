import React from 'react';
import { publisherConfig } from '../../publisher.config';
import { ShieldCheck, BookCheck } from 'lucide-react';

export const About: React.FC = () => {
  return (
    <section id="about" className="py-16 md:py-24 bg-white border-b border-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Eyebrow */}
        <div className="inline-flex items-center gap-2 py-1 px-3 bg-blue-50 text-brand-blue text-xs font-bold rounded-full mb-4">
          <span>ABOUT VED PUBLISHING HOUSE</span>
        </div>

        {/* Split Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          
          {/* Left Column: Vision & Director Quote */}
          <div className="lg:col-span-5 space-y-6">
            <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-charcoal-900 leading-[1.18]">
              Your words, professionally produced. <br />
              <span className="text-brand-blue">Your rights, always protected.</span>
            </h2>

            {/* Dr. Haresh Dayatar Director Card */}
            <div className="p-6 bg-slate-50 rounded-2xl border border-slate-200 shadow-subtle">
              <div className="flex items-center gap-4 mb-3">
                <div className="w-12 h-12 rounded-full bg-brand-blue text-white flex items-center justify-center font-serif font-bold text-lg">
                  HD
                </div>
                <div>
                  <h4 className="font-bold text-charcoal-900 text-base">
                    {publisherConfig.director}
                  </h4>
                  <p className="text-xs text-brand-blue font-semibold">
                    Founder & Editorial Director
                  </p>
                </div>
              </div>
              <p className="font-gujarati text-xs text-charcoal-700 leading-relaxed italic">
                "ગુરુ તે જ દીવડો, જે અજ્ઞાનના અંધકારને જ્ઞાનના પ્રકાશથી દૂર કરે. પુસ્તક એ જ્ઞાનનું શાશ્વત માધ્યમ છે, અને દરેક લેખકનું કાર્ય વિશ્વ સુધી પહોંચવું જોઈએ."
              </p>
            </div>
          </div>

          {/* Right Column: Narrative Details */}
          <div className="lg:col-span-7 space-y-6 text-charcoal-600 text-sm sm:text-base leading-relaxed">
            <p>
              <strong>{publisherConfig.name}</strong> was established to provide authors, scholars, educators, and poets a truly one-stop academic and professional publishing destination.
            </p>

            <p>
              Many publishers either demand exorbitant fees with minimal support or offer self-publishing services without editorial rigor. We pride ourselves on offering the perfect bridge: <strong>expert guidance, official ISBN registration, high-definition printing, and durable binding</strong>—all provided at affordable and transparent rates.
            </p>

            {/* Highlights Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4">
              <div className="p-4 rounded-xl bg-slate-50 border border-slate-100 flex items-start gap-3">
                <ShieldCheck className="w-5 h-5 text-brand-blue shrink-0 mt-0.5" />
                <div>
                  <h5 className="font-bold text-xs text-charcoal-900 uppercase tracking-wider mb-1">
                    100% Author Rights
                  </h5>
                  <p className="text-xs text-charcoal-500">
                    You preserve full copyright, ownership, and royalties over your book and research work.
                  </p>
                </div>
              </div>

              <div className="p-4 rounded-xl bg-slate-50 border border-slate-100 flex items-start gap-3">
                <BookCheck className="w-5 h-5 text-brand-blue shrink-0 mt-0.5" />
                <div>
                  <h5 className="font-bold text-xs text-charcoal-900 uppercase tracking-wider mb-1">
                    Academic Standards
                  </h5>
                  <p className="text-xs text-charcoal-500">
                    Compliant with university submission criteria, UGC recommendations, and thesis guidelines.
                  </p>
                </div>
              </div>
            </div>

          </div>

        </div>

        {/* Statistics Banner */}
        <div className="mt-16 pt-10 border-t border-slate-200 grid grid-cols-2 md:grid-cols-4 gap-6">
          {publisherConfig.stats.map((stat, idx) => (
            <div key={idx} className="p-5 rounded-xl bg-slate-50 border border-slate-100 text-center sm:text-left">
              <span className="font-serif text-3xl sm:text-4xl font-bold text-brand-blue">
                {stat.value}
              </span>
              <span className="block text-xs font-semibold text-charcoal-500 uppercase tracking-wider mt-1">
                {stat.label}
              </span>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
