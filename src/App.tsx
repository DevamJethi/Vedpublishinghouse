import React, { useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { Services } from './components/Services';
import { WhyChooseUs } from './components/WhyChooseUs';
import { About } from './components/About';
import { PublishingProcess } from './components/PublishingProcess';
import { EnquiryForm } from './components/EnquiryForm';
import { FAQ } from './components/FAQ';
import { Contact } from './components/Contact';
import { FinalCTA } from './components/FinalCTA';
import { Footer } from './components/Footer';
import { AdminDashboard } from './components/AdminDashboard';

export const App: React.FC = () => {
  const [isAdminOpen, setIsAdminOpen] = useState(false);

  return (
    <div className="min-h-screen flex flex-col bg-white text-charcoal-900 selection:bg-brand-blue selection:text-white">
      {/* Skip to Content for Accessibility */}
      <a
        href="#enquiry"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:px-4 focus:py-2 focus:bg-brand-blue focus:text-white focus:rounded-lg focus:shadow-lift"
      >
        Skip to Manuscript Submission Form
      </a>

      {/* Main Sticky Navigation matching Theme Reference 1 */}
      <Navbar onOpenAdmin={() => setIsAdminOpen(true)} />

      {/* Page Sections */}
      <main id="main-content" className="flex-1">
        {/* Hero Section matching Theme Reference 1 */}
        <Hero />

        <Services />

        {/* Benefits & USPs from Poster */}
        <WhyChooseUs />

        {/* About Ved Publishing House & Dr. Haresh B. Dayatar */}
        <About />

        {/* 6-Stage Publishing Process */}
        <PublishingProcess />

        {/* Client Publishing Submission Form */}
        <EnquiryForm />

        {/* FAQ Accordion */}
        <FAQ />

        {/* Contact Directory */}
        <Contact />

        {/* Final Bottom Banner */}
        <FinalCTA />
      </main>

      {/* Modern Footer */}
      <Footer onOpenAdmin={() => setIsAdminOpen(true)} />

      {/* Admin Dashboard Modal */}
      {isAdminOpen && <AdminDashboard onClose={() => setIsAdminOpen(false)} />}
    </div>
  );
};

export default App;
