import React from 'react';
import { Mail, Phone, MapPin, Clock, MessageCircle, Instagram } from 'lucide-react';
import { publisherConfig } from '../../publisher.config';

export const Contact: React.FC = () => {
  return (
    <section id="contact" className="py-16 md:py-24 bg-slate-50 border-b border-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Eyebrow & Title */}
        <div className="inline-flex items-center gap-2 py-1 px-3 bg-blue-50 text-brand-blue text-xs font-bold rounded-full mb-4">
          <span>CONTACT THE PUBLISHER</span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
          
          {/* Left Column: House Profile & Statement */}
          <div className="lg:col-span-6 space-y-6">
            <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-charcoal-900 leading-tight">
              Connect Directly with <br />
              <span className="text-brand-blue">Dr. Haresh B. Dayatar</span>
            </h2>

            <p className="text-base text-charcoal-600 leading-relaxed max-w-lg">
              Have a question about official ISBN registration, university thesis format, printing batches, or cover layout? Contact us directly by phone, WhatsApp, or email.
            </p>

            <div className="p-5 rounded-2xl bg-white border border-slate-200 shadow-subtle space-y-3">
              <div className="font-gujarati font-bold text-base text-charcoal-900">
                "તમારા શબ્દો... અમારી જવાબદારી... તમારી સફળતા અમારી પ્રાથમિકતા!"
              </div>
              <p className="text-xs text-charcoal-500 leading-relaxed">
                Whether you are ready with a finalized manuscript or need initial editorial consultation, our desk is here to assist you at every step.
              </p>
            </div>

            <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
              <a
                href={publisherConfig.contact.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold rounded-lg shadow-sm transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Chat on WhatsApp</span>
              </a>

              <a
                href={`tel:${publisherConfig.contact.phone}`}
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-white hover:bg-slate-100 text-charcoal-800 border border-slate-200 text-xs font-bold rounded-lg transition-colors"
              >
                <Phone className="w-4 h-4 text-brand-blue" />
                <span>Call +91 76218 70709</span>
              </a>
            </div>
          </div>

          {/* Right Column: Contact Details Card */}
          <div className="lg:col-span-6 bg-white border border-slate-200 p-8 sm:p-10 shadow-elevated rounded-2xl">
            <div className="flex items-center justify-between border-b border-slate-100 pb-4 mb-6">
              <div>
                <span className="font-serif text-xl font-bold text-charcoal-900">
                  {publisherConfig.name}
                </span>
              </div>
              <span className="text-[10px] font-bold uppercase tracking-wider bg-blue-50 text-brand-blue px-3 py-1 rounded-full">
                Editorial Desk
              </span>
            </div>

            <div className="space-y-6 text-sm">
              {/* Director & Contact */}
              <div className="flex items-start gap-4">
                <div className="p-2.5 bg-blue-50 rounded-xl text-brand-blue shrink-0 mt-0.5">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-xs font-bold uppercase tracking-wider text-slate-400 block mb-1">
                    Editorial Director & Contact
                  </span>
                  <div className="font-bold text-charcoal-900 text-base">
                    {publisherConfig.director}
                  </div>
                  <a
                    href={`tel:${publisherConfig.contact.phone}`}
                    className="text-brand-blue font-bold text-sm hover:underline block mt-0.5"
                  >
                    {publisherConfig.contact.phoneFormatted}
                  </a>
                </div>
              </div>

              {/* Email Address */}
              <div className="flex items-start gap-4">
                <div className="p-2.5 bg-blue-50 rounded-xl text-brand-blue shrink-0 mt-0.5">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-xs font-bold uppercase tracking-wider text-slate-400 block mb-1">
                    Official Submissions & Enquiries
                  </span>
                  <a
                    href={`mailto:${publisherConfig.contact.email}`}
                    className="text-charcoal-900 font-bold text-sm hover:text-brand-blue hover:underline"
                  >
                    {publisherConfig.contact.email}
                  </a>
                  <p className="text-[11px] text-charcoal-500 mt-0.5">
                    All online form submissions are instantly dispatched to this address.
                  </p>
                </div>
              </div>

              {/* Location */}
              <div className="flex items-start gap-4">
                <div className="p-2.5 bg-blue-50 rounded-xl text-brand-blue shrink-0 mt-0.5">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-xs font-bold uppercase tracking-wider text-slate-400 block mb-1">
                    Headquarters
                  </span>
                  <div className="text-charcoal-800 text-sm font-medium">
                    Gujarat, India
                  </div>
                </div>
              </div>

              {/* Working Hours */}
              <div className="flex items-start gap-4">
                <div className="p-2.5 bg-blue-50 rounded-xl text-brand-blue shrink-0 mt-0.5">
                  <Clock className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-xs font-bold uppercase tracking-wider text-slate-400 block mb-1">
                    Reception Hours
                  </span>
                  <div className="text-charcoal-700 text-sm">
                    {publisherConfig.contact.businessHours}
                  </div>
                </div>
              </div>

              {/* Social Media Link (Instagram from Poster) */}
              <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
                <span className="text-xs font-bold uppercase tracking-wider text-slate-400">
                  Follow On Social
                </span>
                <a
                  href={publisherConfig.contact.social.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-pink-50 text-pink-700 hover:bg-pink-100 text-xs font-bold transition-colors"
                >
                  <Instagram className="w-4 h-4" />
                  <span>@vedpublishinghouse</span>
                </a>
              </div>

            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
