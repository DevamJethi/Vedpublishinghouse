import React from 'react';
import { publisherConfig } from '../../publisher.config';

export const About: React.FC = () => {
  return (
    <section id="about" className="py-20 md:py-32 bg-white border-b border-parchment-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header Eyebrow */}
        <div className="flex items-center gap-3 mb-10">
          <span className="text-xs uppercase tracking-[0.25em] font-semibold text-editorial-crimson">
            01 &bull; About the Publisher
          </span>
          <div className="h-[1px] bg-parchment-300 flex-1 max-w-xs"></div>
        </div>

        {/* Editorial Split Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          
          {/* Left Column: Large Manifesto Statement */}
          <div className="lg:col-span-5">
            <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-normal text-charcoal-950 leading-[1.15]">
              We do not simply produce books; we curate, defend, and elevate the <span className="italic text-editorial-crimson font-serif">author's lifelong vision.</span>
            </h2>

            <div className="mt-8 pt-8 border-t border-parchment-200 flex items-center gap-5">
              <div className="font-serif text-5xl font-light text-charcoal-300">
                28
              </div>
              <div className="text-xs text-charcoal-600 leading-snug">
                Years of steadfast independence, upholding the highest standards of classical and contemporary publishing.
              </div>
            </div>
          </div>

          {/* Right Column: Narrative Philosophy & Editorial Standards */}
          <div className="lg:col-span-7 space-y-6 text-charcoal-700 text-base sm:text-lg leading-relaxed">
            <p>
              Founded in {publisherConfig.foundedYear}, {publisherConfig.name} was established with a singular conviction: that literary craftsmanship, intellectual rigor, and commercial success should never be in conflict. While traditional conglomerates prioritize algorithmic trends and mass uniformity, we remain an author-first editorial house.
            </p>

            <p>
              Our editorial staff consists of seasoned veterans from university presses and major literary houses. We believe every manuscript warrants intense developmental dialogue—examining prose cadences, thematic architecture, and narrative cohesion before a single page is typeset.
            </p>

            <p>
              Crucially, our publishing model is built on transparency. Authors retain <strong>100% of their intellectual property rights</strong>, creative authority over their covers and titles, and access to the world's most extensive book distribution networks.
            </p>

            {/* Editorial Standard Highlights */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-6 mt-8 border-t border-parchment-200">
              <div>
                <div className="text-xs uppercase tracking-wider font-semibold text-charcoal-900 mb-1">
                  Editorial Rigor
                </div>
                <p className="text-xs sm:text-sm text-charcoal-600 leading-normal">
                  Three distinct passes of developmental review, Chicago Manual styling, and line-by-line proofing.
                </p>
              </div>

              <div>
                <div className="text-xs uppercase tracking-wider font-semibold text-charcoal-900 mb-1">
                  Heirloom Production
                </div>
                <p className="text-xs sm:text-sm text-charcoal-600 leading-normal">
                  Acid-free archival paper, case-bound cloth bindings, embossed foils, and crisp digital ePub conversions.
                </p>
              </div>
            </div>

          </div>

        </div>

        {/* Publisher Statistics Banner */}
        <div className="mt-16 pt-12 border-t border-parchment-200 grid grid-cols-2 md:grid-cols-4 gap-8">
          {publisherConfig.stats.map((stat, idx) => (
            <div key={idx} className="flex flex-col">
              <span className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-charcoal-900">
                {stat.value}
              </span>
              <span className="text-xs sm:text-sm text-charcoal-500 uppercase tracking-wider mt-1">
                {stat.label}
              </span>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
