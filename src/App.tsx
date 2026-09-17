import React, { useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Services } from './components/Services';
import { WhyChooseUs } from './components/WhyChooseUs';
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
    <div className="min-h-screen flex flex-col bg-parchment-50 text-charcoal-900 selection:bg-editorial-crimson selection:text-white">
      {/* Skip to Content for Accessibility */}
      <a
        href="#enquiry"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:px-4 focus:py-2 focus:bg-editorial-crimson focus:text-white focus:rounded-sm focus:shadow-lift"
      >
        Skip to Manuscript Submission Form
      </a>

      {/* Main Sticky Navigation */}
      <Navbar onOpenAdmin={() => setIsAdminOpen(true)} />

      {/* Page Sections */}
      <main id="main-content" className="flex-1">
        <Hero />
        <About />
        <Services />
        <WhyChooseUs />
        <PublishingProcess />
        <EnquiryForm />
        <FAQ />
        <Contact />
        <FinalCTA />
      </main>

      {/* Minimal Editorial Footer */}
      <Footer onOpenAdmin={() => setIsAdminOpen(true)} />

      {/* Admin Dashboard Modal */}
      {isAdminOpen && <AdminDashboard onClose={() => setIsAdminOpen(false)} />}
    </div>
  );
};

export default App;
