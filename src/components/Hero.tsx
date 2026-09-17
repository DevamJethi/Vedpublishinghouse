import React from 'react';
import { ArrowRight, Check } from 'lucide-react';
import { publisherConfig } from '../../publisher.config';

export const Hero: React.FC = () => {
  return (
    <section className="relative overflow-hidden bg-parchment-50 pt-12 pb-20 md:pt-20 md:pb-32 border-b border-parchment-200">
      {/* Editorial Watermark Texture */}
      <div 
        className="absolute inset-0 pointer-events-none opacity-[0.03] select-none"
        aria-hidden="true"
      >
        <div className="absolute -right-24 -top-24 text-[240px] font-serif font-bold text-charcoal-900 leading-none">
          A&H
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Column: Text & CTAs */}
          <div className="lg:col-span-7 flex flex-col space-y-6">
            
            {/* Top Eyebrow Badge */}
            <div className="inline-flex items-center gap-2 self-start py-1 px-3 bg-parchment-100 border border-parchment-300 text-charcoal-700 text-xs font-medium tracking-widest uppercase rounded-sm">
              <span className="w-1.5 h-1.5 rounded-full bg-editorial-crimson"></span>
              Accepting Submissions for 2025–2026
            </div>

            {/* Main Headline */}
            <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl xl:text-7xl font-bold text-charcoal-950 tracking-tight leading-[1.08]">
              Your Story Deserves to Be <span className="italic font-normal text-editorial-crimson">Published.</span>
            </h1>

            {/* Supporting Text */}
            <p className="text-base sm:text-lg text-charcoal-700 max-w-2xl leading-relaxed font-normal">
              At {publisherConfig.shortName}, we partner with authors, scholars, and distinctive storytellers to transform manuscripts into heirloom-quality books. From developmental editing to bespoke typography, fine press printing, and worldwide bookstore placement—we champion your work with unyielding dedication.
            </p>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-2">
              <a
                href="#enquiry"
                className="inline-flex items-center justify-center px-7 py-4 text-xs sm:text-sm font-semibold tracking-wider uppercase text-parchment-50 bg-editorial-crimson hover:bg-editorial-burgundy transition-all duration-200 shadow-lift hover:shadow-elevated rounded-sm text-center"
              >
                <span>Submit Your Book</span>
                <ArrowRight className="w-4 h-4 ml-2.5" />
              </a>

              <a
                href="#services"
                className="inline-flex items-center justify-center px-7 py-4 text-xs sm:text-sm font-semibold tracking-wider uppercase text-charcoal-800 bg-transparent hover:bg-parchment-100 border border-parchment-300 hover:border-charcoal-400 transition-all duration-200 rounded-sm text-center"
              >
                <span>Explore Our Services</span>
              </a>
            </div>

            {/* Trust Markers */}
            <div className="pt-6 border-t border-parchment-200 grid grid-cols-2 sm:grid-cols-3 gap-4 text-xs text-charcoal-600">
              <div className="flex items-center gap-2">
                <Check className="w-3.5 h-3.5 text-editorial-crimson shrink-0" />
                <span>100% Rights Retained</span>
              </div>
              <div className="flex items-center gap-2">
                <Check className="w-3.5 h-3.5 text-editorial-crimson shrink-0" />
                <span>Global Wholesaler Supply</span>
              </div>
              <div className="flex items-center gap-2">
                <Check className="w-3.5 h-3.5 text-editorial-crimson shrink-0" />
                <span>Master Book Designers</span>
              </div>
            </div>

          </div>

          {/* Right Column: Editorial Bookcraft Visual */}
          <div className="lg:col-span-5 flex justify-center lg:justify-end">
            <div className="relative w-full max-w-md">
              
              {/* Background Folio Shadow Card */}
              <div className="absolute -inset-2 bg-gradient-to-tr from-parchment-300 to-parchment-200 rounded-sm transform rotate-1 opacity-60"></div>

              {/* Main Folio Plate */}
              <div className="relative bg-white border border-parchment-300 p-8 sm:p-10 shadow-lift rounded-sm">
                
                {/* Book Header / Running Head */}
                <div className="flex justify-between items-center border-b border-parchment-200 pb-4 mb-8 text-[11px] font-serif tracking-[0.2em] uppercase text-charcoal-500">
                  <span>CHAPTER I</span>
                  <span>THE FIRST EDITION</span>
                </div>

                {/* Chapter Opening Layout */}
                <div className="space-y-4">
                  <div className="font-serif text-2xl sm:text-3xl text-charcoal-900 leading-snug">
                    <span className="float-left font-serif text-5xl sm:text-6xl leading-none mr-3 text-editorial-crimson font-bold">
                      T
                    </span>
                    he art of bookcraft is not merely about ink on bound paper. It is the architectural housing of human conscience and endurance.
                  </div>

                  <p className="text-xs sm:text-sm text-charcoal-600 leading-relaxed font-serif italic pt-2">
                    "Every book published under the Aethelgard & Holt imprint is treated as a lasting cultural artifact—engineered to be read, revered, and handed down across generations."
                  </p>
                </div>

                {/* Publisher Seal & Specification Tag */}
                <div className="mt-10 pt-6 border-t border-parchment-200 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-full border border-editorial-crimson/30 flex items-center justify-center text-editorial-crimson">
                      <span className="font-serif text-xs font-bold">A&H</span>
                    </div>
                    <div className="text-[10px] text-charcoal-600 leading-tight">
                      <div className="font-semibold text-charcoal-800">COLOPHON & ARCHIVE</div>
                      <div>Library of Congress Standard</div>
                    </div>
                  </div>

                  <div className="text-[10px] font-mono uppercase bg-parchment-100 text-charcoal-600 px-2 py-1 rounded border border-parchment-200">
                    Est. 1998
                  </div>
                </div>

              </div>

              {/* Floating Award/Notice Ribbon */}
              <div className="absolute -bottom-4 -left-4 bg-charcoal-900 text-parchment-50 py-2.5 px-4 rounded-sm shadow-lift text-xs font-serif flex items-center gap-2 border border-charcoal-800">
                <span className="w-1.5 h-1.5 rounded-full bg-editorial-crimson"></span>
                <span>Editorial Submissions Active</span>
              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
