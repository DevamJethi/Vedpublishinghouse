import React from 'react';
import { Compass, BookCheck, Sparkles, Shield, RefreshCw, MessageSquare } from 'lucide-react';

export const WhyChooseUs: React.FC = () => {
  const principles = [
    {
      num: 'I',
      title: 'Professional Publishing Support',
      desc: 'You collaborate with dedicated publishing advisors who understand current industry benchmarks, wholesale demands, and literary market trends.',
      icon: <Compass className="w-5 h-5 text-editorial-crimson" />,
    },
    {
      num: 'II',
      title: 'Personalized Author Assistance',
      desc: 'You are never routed through anonymous ticketing queues. Your book is assigned a named editorial director who shepherds your manuscript at every milestone.',
      icon: <Sparkles className="w-5 h-5 text-editorial-crimson" />,
    },
    {
      num: 'III',
      title: 'Quality Editorial Standards',
      desc: 'Our editors follow the rigorous Chicago Manual of Style. We respect and amplify your authorial voice without imposing corporate homogenization.',
      icon: <BookCheck className="w-5 h-5 text-editorial-crimson" />,
    },
    {
      num: 'IV',
      title: 'Bespoke Typographic Design',
      desc: 'We shun automated software templates. Each book is custom-typeset with classical margins, proportioned gutters, tailored drop caps, and bespoke chapter headpieces.',
      icon: <Shield className="w-5 h-5 text-editorial-crimson" />,
    },
    {
      num: 'V',
      title: 'End-to-End Publishing Process',
      desc: 'From initial structural analysis through final warehouse dispatch, every single phase is handled under one cohesive, accountable roof.',
      icon: <RefreshCw className="w-5 h-5 text-editorial-crimson" />,
    },
    {
      num: 'VI',
      title: '100% Rights & Transparent Royalties',
      desc: 'You maintain absolute ownership of your copyright, audio rights, foreign translation rights, and film/TV adaptation potential. No ambiguous clauses.',
      icon: <MessageSquare className="w-5 h-5 text-editorial-crimson" />,
    },
  ];

  return (
    <section id="why-us" className="py-20 md:py-32 bg-white border-b border-parchment-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex items-center gap-3 mb-6">
          <span className="text-xs uppercase tracking-[0.25em] font-semibold text-editorial-crimson">
            03 &bull; The Aethelgard Difference
          </span>
          <div className="h-[1px] bg-parchment-300 w-16"></div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start mb-16">
          <div className="lg:col-span-6">
            <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-normal text-charcoal-950 leading-tight">
              Craftsmanship over mass production. Partnership over transaction.
            </h2>
          </div>
          <div className="lg:col-span-6">
            <p className="text-base text-charcoal-600 leading-relaxed">
              Mainstream conglomerates frequently consign midlist authors to neglect, while self-publishing platforms leave writers stranded without editorial judgment. We offer the ideal synthesis: the uncompromising standards and prestige of a heritage publishing house, coupled with full author sovereignty and speed.
            </p>
          </div>
        </div>

        {/* Asymmetrical Editorial Showcase */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {principles.map((item) => (
            <div
              key={item.num}
              className="p-8 border border-parchment-300 bg-parchment-50/50 hover:bg-parchment-50 transition-colors flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className="font-serif font-bold text-2xl text-editorial-crimson">
                    {item.num}
                  </span>
                  <div className="p-2 bg-white rounded-sm border border-parchment-200">
                    {item.icon}
                  </div>
                </div>

                <h3 className="font-serif text-xl font-bold text-charcoal-900 mb-3">
                  {item.title}
                </h3>

                <p className="text-xs sm:text-sm text-charcoal-600 leading-relaxed">
                  {item.desc}
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-parchment-200 text-[11px] font-mono uppercase tracking-wider text-charcoal-400">
                Institutional Guarantee
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
