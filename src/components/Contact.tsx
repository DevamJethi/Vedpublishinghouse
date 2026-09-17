import React from 'react';
import { Mail, Phone, MapPin, Clock, ArrowRight } from 'lucide-react';
import { publisherConfig } from '../../publisher.config';

export const Contact: React.FC = () => {
  return (
    <section id="contact" className="py-20 md:py-32 bg-parchment-50 border-b border-parchment-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Eyebrow & Title */}
        <div className="flex items-center gap-3 mb-4">
          <span className="text-xs uppercase tracking-[0.25em] font-semibold text-editorial-crimson">
            05 &bull; Editorial Directory
          </span>
          <div className="h-[1px] bg-parchment-300 w-16"></div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
          
          {/* Left Column: House Profile & Statement */}
          <div className="lg:col-span-6 space-y-6">
            <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-normal text-charcoal-950">
              Direct Communication with Our Editorial Board
            </h2>

            <p className="text-base text-charcoal-600 leading-relaxed max-w-lg">
              We welcome correspondence from authors, literary agents, librarians, and booksellers. For new manuscripts, we recommend utilizing our online enquiry dossier to ensure expedited acquisitions review.
            </p>

            <div className="pt-4">
              <a
                href="#enquiry"
                className="inline-flex items-center gap-2 px-7 py-4 bg-editorial-crimson hover:bg-editorial-burgundy text-parchment-50 text-xs sm:text-sm font-semibold uppercase tracking-wider rounded-sm shadow-sm transition-all"
              >
                <span>Submit Your Manuscript</span>
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Right Column: Contact Details Dossier */}
          <div className="lg:col-span-6 bg-white border border-parchment-300 p-8 sm:p-10 shadow-subtle rounded-sm">
            <div className="font-serif text-xl font-bold text-charcoal-900 border-b border-parchment-200 pb-4 mb-6">
              {publisherConfig.name}
            </div>

            <div className="space-y-6 text-sm">
              {/* Postal Address */}
              <div className="flex items-start gap-4">
                <div className="p-2 bg-parchment-100 rounded-sm text-editorial-crimson shrink-0 mt-0.5">
                  <MapPin className="w-4 h-4" />
                </div>
                <div>
                  <span className="text-xs font-semibold uppercase tracking-wider text-charcoal-500 block mb-1">
                    Editorial Offices
                  </span>
                  <div className="text-charcoal-800 leading-relaxed">
                    {publisherConfig.contact.address.line1}<br />
                    {publisherConfig.contact.address.line2 && <>{publisherConfig.contact.address.line2}<br /></>}
                    {publisherConfig.contact.address.city}, {publisherConfig.contact.address.state} {publisherConfig.contact.address.postalCode}<br />
                    {publisherConfig.contact.address.country}
                  </div>
                </div>
              </div>

              {/* Submissions & General Email */}
              <div className="flex items-start gap-4">
                <div className="p-2 bg-parchment-100 rounded-sm text-editorial-crimson shrink-0 mt-0.5">
                  <Mail className="w-4 h-4" />
                </div>
                <div>
                  <span className="text-xs font-semibold uppercase tracking-wider text-charcoal-500 block mb-1">
                    Electronic Correspondence
                  </span>
                  <div className="text-charcoal-800 space-y-0.5">
                    <div>
                      <span className="text-charcoal-500 text-xs">Acquisitions: </span>
                      <a href={`mailto:${publisherConfig.contact.submissionsEmail}`} className="text-editorial-crimson hover:underline font-medium">
                        {publisherConfig.contact.submissionsEmail}
                      </a>
                    </div>
                    <div>
                      <span className="text-charcoal-500 text-xs">General: </span>
                      <a href={`mailto:${publisherConfig.contact.email}`} className="text-charcoal-800 hover:text-editorial-crimson hover:underline">
                        {publisherConfig.contact.email}
                      </a>
                    </div>
                  </div>
                </div>
              </div>

              {/* Telephone */}
              <div className="flex items-start gap-4">
                <div className="p-2 bg-parchment-100 rounded-sm text-editorial-crimson shrink-0 mt-0.5">
                  <Phone className="w-4 h-4" />
                </div>
                <div>
                  <span className="text-xs font-semibold uppercase tracking-wider text-charcoal-500 block mb-1">
                    Direct Telephone
                  </span>
                  <a href={`tel:${publisherConfig.contact.phone}`} className="text-charcoal-800 font-medium hover:text-editorial-crimson">
                    {publisherConfig.contact.phone}
                  </a>
                </div>
              </div>

              {/* Business Hours */}
              <div className="flex items-start gap-4">
                <div className="p-2 bg-parchment-100 rounded-sm text-editorial-crimson shrink-0 mt-0.5">
                  <Clock className="w-4 h-4" />
                </div>
                <div>
                  <span className="text-xs font-semibold uppercase tracking-wider text-charcoal-500 block mb-1">
                    Hours of Reception
                  </span>
                  <div className="text-charcoal-700">
                    {publisherConfig.contact.businessHours}
                  </div>
                </div>
              </div>

              {/* Social Media Links */}
              <div className="pt-4 border-t border-parchment-200 flex items-center justify-between">
                <span className="text-xs font-semibold uppercase tracking-wider text-charcoal-500">
                  Literary Networks
                </span>
                <div className="flex items-center gap-4 text-xs font-medium text-charcoal-700">
                  {publisherConfig.contact.social.twitter && (
                    <a href={publisherConfig.contact.social.twitter} target="_blank" rel="noopener noreferrer" className="hover:text-editorial-crimson">
                      Twitter / X
                    </a>
                  )}
                  {publisherConfig.contact.social.instagram && (
                    <a href={publisherConfig.contact.social.instagram} target="_blank" rel="noopener noreferrer" className="hover:text-editorial-crimson">
                      Instagram
                    </a>
                  )}
                  {publisherConfig.contact.social.linkedin && (
                    <a href={publisherConfig.contact.social.linkedin} target="_blank" rel="noopener noreferrer" className="hover:text-editorial-crimson">
                      LinkedIn
                    </a>
                  )}
                  {publisherConfig.contact.social.goodreads && (
                    <a href={publisherConfig.contact.social.goodreads} target="_blank" rel="noopener noreferrer" className="hover:text-editorial-crimson">
                      Goodreads
                    </a>
                  )}
                </div>
              </div>

            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
