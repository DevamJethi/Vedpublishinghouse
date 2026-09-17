import React from 'react';
import { ArrowRight } from 'lucide-react';

export const FinalCTA: React.FC = () => {
  return (
    <section className="py-20 md:py-28 bg-charcoal-950 text-parchment-50 relative overflow-hidden border-b border-charcoal-900">
      {/* Background Subtle Monogram Accent */}
      <div 
        className="absolute -right-20 -bottom-20 text-[260px] font-serif font-bold text-white/[0.02] pointer-events-none select-none leading-none"
        aria-hidden="true"
      >
        A&H
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10 space-y-6">
        <div className="inline-flex items-center gap-2 py-1 px-3 bg-white/5 border border-white/10 text-parchment-300 text-xs font-medium tracking-widest uppercase rounded-sm">
          Begin Your Publishing Journey
        </div>

        <h2 className="font-serif text-3xl sm:text-5xl md:text-6xl font-normal text-white tracking-tight">
          Ready to Publish Your Story?
        </h2>

        <p className="text-base sm:text-lg text-parchment-300 max-w-2xl mx-auto font-light leading-relaxed">
          Tell us about your book and our publishing team will get in touch with you.
        </p>

        <div className="pt-4">
          <a
            href="#enquiry"
            className="inline-flex items-center gap-2.5 px-8 py-4 bg-editorial-crimson hover:bg-editorial-crimsonLight text-parchment-50 text-xs sm:text-sm font-semibold uppercase tracking-wider rounded-sm shadow-lift transition-all"
          >
            <span>Submit Your Publishing Enquiry</span>
            <ArrowRight className="w-4 h-4" />
          </a>
        </div>

        <div className="pt-6 text-xs text-charcoal-400 font-serif italic">
          Zero obligation &bull; Complete copyright retention &bull; Direct editorial review
        </div>
      </div>
    </section>
  );
};
