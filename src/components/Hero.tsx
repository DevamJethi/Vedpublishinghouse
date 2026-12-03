import React from 'react';
import { ArrowRight, PhoneCall, Award, BookOpen, CheckCircle, Sparkles } from 'lucide-react';
import { publisherConfig } from '../../publisher.config';
import { VedLogo } from './VedLogo';

export const Hero: React.FC = () => {
  return (
    <section className="relative overflow-hidden bg-white pt-10 pb-16 md:pt-16 md:pb-24">
      {/* Decorative Background Accents matching Theme Reference 1 */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Column: Headline & Action */}
          <div className="lg:col-span-7 flex flex-col space-y-6 relative z-10">
            
            {/* Playful Geometric Quarter-Circle Accent from Theme Reference 1 */}
            <div className="flex items-center gap-4">
              <div className="relative w-12 h-12 flex-shrink-0">
                <div className="w-12 h-12 rounded-full overflow-hidden flex">
                  <div className="w-6 h-12 bg-brand-cyan"></div>
                  <div className="w-6 h-12 bg-brand-yellow"></div>
                </div>
              </div>
              <div className="inline-flex items-center gap-2 py-1 px-3 bg-brand-blueLight border border-blue-200 text-brand-blue text-xs font-bold tracking-wider uppercase rounded-full">
                <Sparkles className="w-3.5 h-3.5 text-brand-blue" />
                <span>One Stop Solution for Academic & Professional Publishing</span>
              </div>
            </div>

            {/* Brand Name + Logo */}
            <div className="space-y-4">
              <div className="flex items-center justify-start">
                <VedLogo size="lg" className="max-w-full" />
              </div>
              <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black tracking-tight leading-none text-charcoal-900">
                {publisherConfig.name}
              </h1>
            </div>

            {/* Supporting Description */}
            <p className="text-base sm:text-lg text-charcoal-600 max-w-xl leading-relaxed">
              From official <strong>ISBN registration</strong> and <strong>high-quality printing</strong> to <strong>thesis & research project binding</strong>, Ved Publishing House turns your intellect and creativity into professionally crafted books.
            </p>

            {/* Action Buttons matching Theme Reference 1 */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-2">
              <a
                href="#enquiry"
                className="inline-flex items-center justify-center gap-2 px-8 py-3.5 text-sm font-bold text-white bg-brand-blue hover:bg-brand-blueHover transition-all duration-200 rounded-lg shadow-lift hover:shadow-elevated text-center"
              >
                <span>Publish Your Book Now</span>
                <ArrowRight className="w-4 h-4" />
              </a>

              <a
                href={publisherConfig.contact.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-semibold text-charcoal-800 bg-slate-50 hover:bg-slate-100 border border-slate-200 transition-colors rounded-lg text-center"
              >
                <PhoneCall className="w-4 h-4 text-emerald-600" />
                <span>Talk with Director</span>
              </a>
            </div>

            {/* Key Trust Checkmarks from Poster */}
            <div className="pt-6 grid grid-cols-2 sm:grid-cols-3 gap-3 text-xs sm:text-sm font-medium text-charcoal-700">
              <div className="flex items-center gap-2">
                <CheckCircle className="w-4 h-4 text-emerald-500 shrink-0" />
                <span>ISBN Certified</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle className="w-4 h-4 text-emerald-500 shrink-0" />
                <span>Thesis & Project Print</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle className="w-4 h-4 text-emerald-500 shrink-0" />
                <span>100% Author Rights</span>
              </div>
            </div>

            {/* Bottom-left Decorative Dot Matrix Pattern from Theme Reference 1 */}
            <div className="pt-4">
              <div className="dot-grid-red w-36 h-8 opacity-70"></div>
            </div>

          </div>

          {/* Right Column: Bauhaus Geometric Art Bookcraft Composition */}
          <div className="lg:col-span-5 flex justify-center lg:justify-end relative">
            <div className="relative w-full max-w-md">
              
              {/* Top-Right Purple Dot Matrix from Theme Reference 1 */}
              <div className="absolute -top-6 -right-6 dot-grid-purple w-28 h-20 opacity-80 pointer-events-none"></div>

              {/* Main Geometric Canvas */}
              <div className="relative w-full h-[420px] bg-slate-50 rounded-2xl overflow-hidden border border-slate-100 flex items-center justify-center shadow-lift">
                
                {/* Yellow Vertical Wave Graphic from Reference 1 */}
                <div className="absolute top-0 right-0 w-32 h-full bg-brand-yellow/90 transform translate-x-8 rounded-l-[80px]"></div>

                {/* Overlapping Circles & Arches from Reference 1 */}
                {/* Large divided circle (Cyan + Blue) */}
                <div className="absolute top-8 left-12 w-48 h-48 rounded-full overflow-hidden flex shadow-md">
                  <div className="w-24 h-48 bg-brand-cyan"></div>
                  <div className="w-24 h-48 bg-brand-blue"></div>
                </div>

                {/* Vibrant Coral/Red Accent Circle */}
                <div className="absolute top-36 left-4 w-16 h-16 rounded-full bg-brand-red shadow-sm"></div>

                {/* Arched Blue Column Pillar */}
                <div className="absolute bottom-0 left-1/3 w-28 h-64 bg-brand-blue rounded-t-[56px] shadow-lift flex items-center justify-center">
                  <div className="w-16 h-16 rounded-full bg-brand-cyan/80"></div>
                </div>

                {/* Mint Green Small Accent */}
                <div className="absolute top-12 right-12 w-6 h-6 rounded-full bg-emerald-400"></div>

                {/* Floating Publisher Editorial Card */}
                <div className="absolute bottom-6 inset-x-6 bg-white/95 backdrop-blur-md p-5 rounded-xl border border-slate-100 shadow-elevated z-20">
                  <div className="flex items-center justify-between gap-3 mb-2">
                    <div className="flex items-center gap-2">
                      <div className="w-7 h-7 rounded-lg bg-brand-blue flex items-center justify-center text-white">
                        <BookOpen className="w-4 h-4" />
                      </div>
                      <span className="font-bold text-xs text-charcoal-900 uppercase tracking-wider">
                        VED PUBLISHING HOUSE
                      </span>
                    </div>
                    <span className="text-[10px] font-bold bg-amber-100 text-amber-800 px-2 py-0.5 rounded-full">
                      Trusted Results
                    </span>
                  </div>

                  <div className="mt-3 pt-2.5 border-t border-slate-100 flex items-center justify-between text-[11px] text-charcoal-500">
                    <span className="font-semibold text-charcoal-800">
                      Dr. Haresh B. Dayatar
                    </span>
                    <span className="text-brand-blue font-bold">
                      ISBN Registered
                    </span>
                  </div>
                </div>

              </div>

              {/* Floating Quality Seal Badge from Poster */}
              <div className="absolute -bottom-4 -left-4 bg-charcoal-900 text-white py-2.5 px-4 rounded-xl shadow-elevated text-xs flex items-center gap-2.5 border border-slate-700 z-30">
                <Award className="w-4 h-4 text-brand-yellow shrink-0" />
                <div>
                  <div className="font-bold text-[11px]">Quality Service</div>
                  <div className="text-[9px] text-slate-300">Trusted Publishing Results</div>
                </div>
              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
