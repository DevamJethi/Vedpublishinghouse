import React from 'react';
import { ArrowRight, MessageCircle } from 'lucide-react';
import { publisherConfig } from '../../publisher.config';

export const FinalCTA: React.FC = () => {
  return (
    <section className="py-20 md:py-24 bg-brand-darkBlue text-white relative overflow-hidden">
      {/* Decorative Accents matching Theme Reference */}
      <div className="absolute top-0 right-1/4 w-32 h-32 bg-brand-yellow/10 rounded-full blur-3xl pointer-events-none"></div>
      <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-brand-blue/20 rounded-full blur-2xl pointer-events-none"></div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10 space-y-6">
        <div className="inline-flex items-center gap-2 py-1 px-4 bg-white/10 border border-white/20 text-brand-yellow text-xs font-bold uppercase tracking-wider rounded-full">
          <span>તમારો વિચાર... અમારી કલમ...</span>
        </div>

        <h2 className="font-serif text-3xl sm:text-5xl md:text-6xl font-bold tracking-tight text-white">
          Idea તમારું – <br />
          <span className="text-brand-yellow">Publishing અમારું!</span>
        </h2>

        <p className="text-base sm:text-lg text-slate-300 max-w-xl mx-auto leading-relaxed">
          Join hundreds of satisfied authors, professors, and researchers who have published their books, theses, and anthologies with Ved Publishing House.
        </p>

        <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-4">
          <a
            href="#enquiry"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 bg-brand-blue hover:bg-brand-blueHover text-white text-sm font-bold rounded-xl shadow-lift transition-all"
          >
            <span>Fill Publishing Form</span>
            <ArrowRight className="w-4 h-4" />
          </a>

          <a
            href={publisherConfig.contact.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-4 bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-bold rounded-xl shadow-lift transition-all"
          >
            <MessageCircle className="w-4 h-4" />
            <span>Chat on WhatsApp</span>
          </a>
        </div>

        <div className="pt-6 text-xs text-slate-400">
          Official ISBN &bull; 100% Author Rights &bull; Punctual Delivery &bull; Personalized Support
        </div>
      </div>
    </section>
  );
};
