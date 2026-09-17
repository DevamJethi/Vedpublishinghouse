import React, { useState, useEffect } from 'react';
import {
  CheckCircle,
  ArrowRight,
  ArrowLeft,
  Loader2,
  AlertCircle,
  Edit3,
  UploadCloud,
  FileCheck,
} from 'lucide-react';
import { publisherConfig } from '../../publisher.config';
import { EnquiryFormData, FormStep, ContactMethod } from '../types';

const INITIAL_FORM_STATE: EnquiryFormData = {
  client_name: '',
  email: '',
  phone: '',
  city: '',
  country: '',
  contact_method: 'Email',

  book_title: '',
  author_name: '',
  genre: 'Literary Fiction',
  word_count: '',
  language: 'English',
  manuscript_status: 'Complete Manuscript',
  copies_required: '1,000 Copies (Dual Format)',
  publishing_type: 'Print + E-book',

  services_required: ['Editing', 'Cover Design', 'Interior Formatting', 'Distribution'],
  book_description: '',
  manuscript_file_name: '',
};

const STORAGE_KEY = 'aethelgard_enquiry_draft_v1';

export const EnquiryForm: React.FC = () => {
  const [currentStep, setCurrentStep] = useState<FormStep>(1);
  const [formData, setFormData] = useState<EnquiryFormData>(() => {
    try {
      const saved = sessionStorage.getItem(STORAGE_KEY);
      if (saved) return JSON.parse(saved);
    } catch {
      // fallback to initial
    }
    return INITIAL_FORM_STATE;
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isUploadingFile, setIsUploadingFile] = useState(false);
  const [submissionError, setSubmissionError] = useState<string | null>(null);
  const [submittedId, setSubmittedId] = useState<string | null>(null);
  const [submittedAt, setSubmittedAt] = useState<string | null>(null);

  // Sync to session storage to prevent accidental data loss
  useEffect(() => {
    if (currentStep !== 5) {
      try {
        sessionStorage.setItem(STORAGE_KEY, JSON.stringify(formData));
      } catch {
        // ignore quota errors
      }
    }
  }, [formData, currentStep]);

  const updateField = <K extends keyof EnquiryFormData>(key: K, value: EnquiryFormData[K]) => {
    setFormData((prev) => ({ ...prev, [key]: value }));
    if (errors[key]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[key];
        return next;
      });
    }
  };

  const toggleService = (serviceName: string) => {
    setFormData((prev) => {
      const current = prev.services_required;
      if (current.includes(serviceName)) {
        return { ...prev, services_required: current.filter((s) => s !== serviceName) };
      } else {
        return { ...prev, services_required: [...current, serviceName] };
      }
    });
  };

  // Step Validation
  const validateStep1 = (): boolean => {
    const errs: Record<string, string> = {};
    if (!formData.client_name.trim()) errs.client_name = 'Please provide your full legal name.';
    if (!formData.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      errs.email = 'Please provide a valid email address.';
    }
    if (!formData.phone.trim() || formData.phone.trim().length < 5) {
      errs.phone = 'Please provide a primary telephone number with country code.';
    }
    if (!formData.city.trim()) errs.city = 'Please specify your city of residence.';
    if (!formData.country.trim()) errs.country = 'Please specify your country.';

    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const validateStep2 = (): boolean => {
    const errs: Record<string, string> = {};
    if (!formData.book_title.trim()) errs.book_title = 'Please provide your working book title.';
    if (!formData.author_name.trim()) errs.author_name = 'Please specify the author name or pen name.';
    
    const words = Number(formData.word_count);
    if (!formData.word_count || isNaN(words) || words < 500) {
      errs.word_count = 'Please enter an estimated word count (at least 500 words).';
    }
    if (!formData.language.trim()) errs.language = 'Manuscript language is required.';

    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const validateStep3 = (): boolean => {
    const errs: Record<string, string> = {};
    if (!formData.book_description.trim() || formData.book_description.trim().length < 25) {
      errs.book_description = 'Please provide an overview or synopsis of your work (at least 25 characters).';
    }
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleNext = () => {
    if (currentStep === 1 && validateStep1()) setCurrentStep(2);
    else if (currentStep === 2 && validateStep2()) setCurrentStep(3);
    else if (currentStep === 3 && validateStep3()) setCurrentStep(4);
  };

  const handleBack = () => {
    if (currentStep > 1) setCurrentStep((prev) => (prev - 1) as FormStep);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmissionError(null);
    setIsSubmitting(true);

    try {
      const response = await fetch('/api/enquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      const result = await response.json();

      if (response.ok && result.success) {
        setSubmittedId(result.enquiryId);
        setSubmittedAt(result.submissionDate || new Date().toISOString());
        setCurrentStep(5);
        sessionStorage.removeItem(STORAGE_KEY);
      } else {
        setSubmissionError(result.message || 'Submission failed. Please verify your inputs.');
      }
    } catch {
      setSubmissionError('Unable to connect to the publishing server. Please check your network connection or try again shortly.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleFileUploadSim = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const formattedName = `${file.name} (${(file.size / (1024 * 1024)).toFixed(2)} MB)`;
    updateField('manuscript_file_name', formattedName);

    // Read and upload to server
    const reader = new FileReader();
    reader.onload = async () => {
      setIsUploadingFile(true);
      try {
        const base64 = reader.result as string;
        const res = await fetch('/api/upload', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            filename: file.name,
            fileData: base64,
          }),
        });
        if (res.ok) {
          const data = await res.json();
          if (data.fileUrl) {
            updateField('manuscript_file_url', data.fileUrl);
          }
        }
      } catch (err) {
        console.warn('Could not upload file to server directly:', err);
      } finally {
        setIsUploadingFile(false);
      }
    };
    reader.readAsDataURL(file);
  };

  const resetForm = () => {
    setFormData(INITIAL_FORM_STATE);
    setCurrentStep(1);
    setSubmittedId(null);
    setSubmittedAt(null);
  };

  const availableServices = [
    'Editing',
    'Proofreading',
    'Cover Design',
    'Interior Formatting',
    'ISBN',
    'Printing',
    'Distribution',
    'Marketing',
    'Complete Publishing Package',
    'Other',
  ];

  return (
    <section id="enquiry" className="py-20 md:py-32 bg-white border-b border-parchment-200">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Eyebrow & Title */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 py-1 px-3 bg-parchment-100 border border-parchment-300 text-charcoal-700 text-xs font-medium tracking-widest uppercase rounded-sm mb-4">
            Submissions & Acquisitions
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-normal text-charcoal-950 mb-4">
            Let's Bring Your Book to Life.
          </h2>
          <p className="text-sm sm:text-base text-charcoal-600 leading-relaxed">
            Please complete the comprehensive publishing enquiry below. Our editorial board reviews each submission and will contact you directly within two business days.
          </p>
        </div>

        {/* Progress Tracker (Steps 1 to 4) */}
        {currentStep !== 5 && (
          <div className="mb-12" aria-label="Submission progress">
            <div className="grid grid-cols-4 gap-2 border-b border-parchment-300 pb-4">
              {[
                { step: 1, label: 'Client Info' },
                { step: 2, label: 'Book Specs' },
                { step: 3, label: 'Requirements' },
                { step: 4, label: 'Review' },
              ].map((item) => {
                const isActive = currentStep === item.step;
                const isCompleted = currentStep > item.step;
                return (
                  <button
                    key={item.step}
                    type="button"
                    disabled={isSubmitting || currentStep < item.step}
                    onClick={() => setCurrentStep(item.step as FormStep)}
                    className={`text-left transition-colors ${
                      isActive
                        ? 'text-editorial-crimson font-bold'
                        : isCompleted
                        ? 'text-charcoal-800 hover:text-editorial-crimson'
                        : 'text-charcoal-400 cursor-default'
                    }`}
                  >
                    <div className="text-[11px] font-mono uppercase tracking-wider">
                      Step 0{item.step}
                    </div>
                    <div className="text-xs sm:text-sm font-serif truncate">
                      {item.label}
                    </div>
                    <div
                      className={`h-1 w-full mt-2 rounded-full transition-colors ${
                        isActive
                          ? 'bg-editorial-crimson'
                          : isCompleted
                          ? 'bg-charcoal-800'
                          : 'bg-parchment-200'
                      }`}
                    />
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* Form Container */}
        <div className="bg-parchment-50 border border-parchment-300 p-6 sm:p-10 shadow-subtle rounded-sm">
          
          {/* STEP 1: Client Information */}
          {currentStep === 1 && (
            <div className="space-y-6">
              <div className="border-b border-parchment-200 pb-4">
                <h3 className="font-serif text-2xl font-bold text-charcoal-900">
                  Step 1 &bull; Client & Author Dossier
                </h3>
                <p className="text-xs sm:text-sm text-charcoal-600 mt-1">
                  Tell us who you are and where we can direct official editorial communications.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {/* Full Name */}
                <div className="sm:col-span-2">
                  <label className="block text-xs font-semibold uppercase tracking-wider text-charcoal-700 mb-1.5">
                    Full Legal Name <span className="text-editorial-crimson">*</span>
                  </label>
                  <input
                    type="text"
                    value={formData.client_name}
                    onChange={(e) => updateField('client_name', e.target.value)}
                    placeholder="e.g., Jonathan Sterling"
                    className={`w-full px-4 py-3 bg-white border text-sm text-charcoal-900 rounded-sm focus:bg-white focus:outline-none focus:border-editorial-crimson ${
                      errors.client_name ? 'border-editorial-crimson bg-editorial-crimson/5' : 'border-parchment-300'
                    }`}
                  />
                  {errors.client_name && (
                    <p className="text-xs text-editorial-crimson mt-1">{errors.client_name}</p>
                  )}
                </div>

                {/* Email Address */}
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-charcoal-700 mb-1.5">
                    Email Address <span className="text-editorial-crimson">*</span>
                  </label>
                  <input
                    type="email"
                    value={formData.email}
                    onChange={(e) => updateField('email', e.target.value)}
                    placeholder="name@example.com"
                    className={`w-full px-4 py-3 bg-white border text-sm text-charcoal-900 rounded-sm focus:bg-white focus:outline-none focus:border-editorial-crimson ${
                      errors.email ? 'border-editorial-crimson bg-editorial-crimson/5' : 'border-parchment-300'
                    }`}
                  />
                  {errors.email && <p className="text-xs text-editorial-crimson mt-1">{errors.email}</p>}
                </div>

                {/* Phone Number */}
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-charcoal-700 mb-1.5">
                    Phone Number <span className="text-editorial-crimson">*</span>
                  </label>
                  <input
                    type="tel"
                    value={formData.phone}
                    onChange={(e) => updateField('phone', e.target.value)}
                    placeholder="+1 (555) 019-2834"
                    className={`w-full px-4 py-3 bg-white border text-sm text-charcoal-900 rounded-sm focus:bg-white focus:outline-none focus:border-editorial-crimson ${
                      errors.phone ? 'border-editorial-crimson bg-editorial-crimson/5' : 'border-parchment-300'
                    }`}
                  />
                  {errors.phone && <p className="text-xs text-editorial-crimson mt-1">{errors.phone}</p>}
                </div>

                {/* City */}
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-charcoal-700 mb-1.5">
                    City <span className="text-editorial-crimson">*</span>
                  </label>
                  <input
                    type="text"
                    value={formData.city}
                    onChange={(e) => updateField('city', e.target.value)}
                    placeholder="e.g., London, Boston, Melbourne"
                    className={`w-full px-4 py-3 bg-white border text-sm text-charcoal-900 rounded-sm focus:bg-white focus:outline-none focus:border-editorial-crimson ${
                      errors.city ? 'border-editorial-crimson bg-editorial-crimson/5' : 'border-parchment-300'
                    }`}
                  />
                  {errors.city && <p className="text-xs text-editorial-crimson mt-1">{errors.city}</p>}
                </div>

                {/* Country */}
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-charcoal-700 mb-1.5">
                    Country <span className="text-editorial-crimson">*</span>
                  </label>
                  <input
                    type="text"
                    value={formData.country}
                    onChange={(e) => updateField('country', e.target.value)}
                    placeholder="e.g., United States, United Kingdom"
                    className={`w-full px-4 py-3 bg-white border text-sm text-charcoal-900 rounded-sm focus:bg-white focus:outline-none focus:border-editorial-crimson ${
                      errors.country ? 'border-editorial-crimson bg-editorial-crimson/5' : 'border-parchment-300'
                    }`}
                  />
                  {errors.country && <p className="text-xs text-editorial-crimson mt-1">{errors.country}</p>}
                </div>

                {/* Preferred Contact Method */}
                <div className="sm:col-span-2">
                  <label className="block text-xs font-semibold uppercase tracking-wider text-charcoal-700 mb-2">
                    Preferred Contact Method
                  </label>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                    {(['Email', 'Phone', 'Video Call', 'WhatsApp'] as ContactMethod[]).map((method) => (
                      <button
                        type="button"
                        key={method}
                        onClick={() => updateField('contact_method', method)}
                        className={`py-2.5 px-3 text-xs font-medium rounded-sm border text-center transition-all ${
                          formData.contact_method === method
                            ? 'bg-charcoal-900 text-parchment-50 border-charcoal-900 shadow-sm'
                            : 'bg-white text-charcoal-700 border-parchment-300 hover:border-charcoal-400'
                        }`}
                      >
                        {method}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Navigation button */}
              <div className="pt-6 border-t border-parchment-200 flex justify-end">
                <button
                  type="button"
                  onClick={handleNext}
                  className="inline-flex items-center gap-2 px-6 py-3 bg-editorial-crimson text-parchment-50 text-xs font-semibold uppercase tracking-wider hover:bg-editorial-burgundy transition-colors rounded-sm shadow-sm"
                >
                  <span>Continue to Book Information</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}

          {/* STEP 2: Book Information */}
          {currentStep === 2 && (
            <div className="space-y-6">
              <div className="border-b border-parchment-200 pb-4">
                <h3 className="font-serif text-2xl font-bold text-charcoal-900">
                  Step 2 &bull; Manuscript Specifications
                </h3>
                <p className="text-xs sm:text-sm text-charcoal-600 mt-1">
                  Provide the literary and structural parameters of your manuscript.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {/* Book Title */}
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-charcoal-700 mb-1.5">
                    Working Book Title <span className="text-editorial-crimson">*</span>
                  </label>
                  <input
                    type="text"
                    value={formData.book_title}
                    onChange={(e) => updateField('book_title', e.target.value)}
                    placeholder="e.g., The Architecture of Solitude"
                    className={`w-full px-4 py-3 bg-white border text-sm text-charcoal-900 rounded-sm focus:outline-none focus:border-editorial-crimson ${
                      errors.book_title ? 'border-editorial-crimson bg-editorial-crimson/5' : 'border-parchment-300'
                    }`}
                  />
                  {errors.book_title && <p className="text-xs text-editorial-crimson mt-1">{errors.book_title}</p>}
                </div>

                {/* Author / Pen Name */}
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-charcoal-700 mb-1.5">
                    Author / Pen Name <span className="text-editorial-crimson">*</span>
                  </label>
                  <input
                    type="text"
                    value={formData.author_name}
                    onChange={(e) => updateField('author_name', e.target.value)}
                    placeholder="e.g., J. M. Sterling"
                    className={`w-full px-4 py-3 bg-white border text-sm text-charcoal-900 rounded-sm focus:outline-none focus:border-editorial-crimson ${
                      errors.author_name ? 'border-editorial-crimson bg-editorial-crimson/5' : 'border-parchment-300'
                    }`}
                  />
                  {errors.author_name && <p className="text-xs text-editorial-crimson mt-1">{errors.author_name}</p>}
                </div>

                {/* Book Category / Genre */}
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-charcoal-700 mb-1.5">
                    Category / Genre <span className="text-editorial-crimson">*</span>
                  </label>
                  <select
                    value={formData.genre}
                    onChange={(e) => updateField('genre', e.target.value)}
                    className="w-full px-4 py-3 bg-white border border-parchment-300 text-sm text-charcoal-900 rounded-sm focus:outline-none focus:border-editorial-crimson"
                  >
                    {publisherConfig.genres.map((g) => (
                      <option key={g} value={g}>{g}</option>
                    ))}
                  </select>
                </div>

                {/* Approximate Word Count */}
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-charcoal-700 mb-1.5">
                    Approximate Word Count <span className="text-editorial-crimson">*</span>
                  </label>
                  <input
                    type="number"
                    value={formData.word_count}
                    onChange={(e) => updateField('word_count', e.target.value)}
                    placeholder="e.g., 75000"
                    min="500"
                    step="500"
                    className={`w-full px-4 py-3 bg-white border text-sm text-charcoal-900 rounded-sm focus:outline-none focus:border-editorial-crimson ${
                      errors.word_count ? 'border-editorial-crimson bg-editorial-crimson/5' : 'border-parchment-300'
                    }`}
                  />
                  {errors.word_count && <p className="text-xs text-editorial-crimson mt-1">{errors.word_count}</p>}
                </div>

                {/* Language */}
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-charcoal-700 mb-1.5">
                    Language <span className="text-editorial-crimson">*</span>
                  </label>
                  <input
                    type="text"
                    value={formData.language}
                    onChange={(e) => updateField('language', e.target.value)}
                    placeholder="e.g., English, French, Spanish"
                    className="w-full px-4 py-3 bg-white border border-parchment-300 text-sm text-charcoal-900 rounded-sm focus:outline-none focus:border-editorial-crimson"
                  >
                  </input>
                </div>

                {/* Current Manuscript Status */}
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-charcoal-700 mb-1.5">
                    Current Manuscript Status <span className="text-editorial-crimson">*</span>
                  </label>
                  <select
                    value={formData.manuscript_status}
                    onChange={(e) => updateField('manuscript_status', e.target.value)}
                    className="w-full px-4 py-3 bg-white border border-parchment-300 text-sm text-charcoal-900 rounded-sm focus:outline-none focus:border-editorial-crimson"
                  >
                    {publisherConfig.manuscriptStatuses.map((s) => (
                      <option key={s} value={s}>{s}</option>
                    ))}
                  </select>
                </div>

                {/* Expected Number of Copies */}
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-charcoal-700 mb-1.5">
                    Expected Number of Copies
                  </label>
                  <input
                    type="text"
                    value={formData.copies_required}
                    onChange={(e) => updateField('copies_required', e.target.value)}
                    placeholder="e.g., 1,000 Copies or Print-on-Demand"
                    className="w-full px-4 py-3 bg-white border border-parchment-300 text-sm text-charcoal-900 rounded-sm focus:outline-none focus:border-editorial-crimson"
                  />
                </div>

                {/* Publishing Type */}
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-charcoal-700 mb-1.5">
                    Publishing Type <span className="text-editorial-crimson">*</span>
                  </label>
                  <select
                    value={formData.publishing_type}
                    onChange={(e) => updateField('publishing_type', e.target.value)}
                    className="w-full px-4 py-3 bg-white border border-parchment-300 text-sm text-charcoal-900 rounded-sm focus:outline-none focus:border-editorial-crimson"
                  >
                    <option value="Print">Print</option>
                    <option value="E-book">E-book</option>
                    <option value="Print + E-book">Print + E-book</option>
                    <option value="Not Sure">Not Sure</option>
                  </select>
                </div>
              </div>

              {/* Navigation buttons */}
              <div className="pt-6 border-t border-parchment-200 flex items-center justify-between">
                <button
                  type="button"
                  onClick={handleBack}
                  className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-medium text-charcoal-700 hover:text-charcoal-950 uppercase tracking-wider"
                >
                  <ArrowLeft className="w-4 h-4" />
                  <span>Back</span>
                </button>
                <button
                  type="button"
                  onClick={handleNext}
                  className="inline-flex items-center gap-2 px-6 py-3 bg-editorial-crimson text-parchment-50 text-xs font-semibold uppercase tracking-wider hover:bg-editorial-burgundy transition-colors rounded-sm shadow-sm"
                >
                  <span>Continue to Requirements</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}

          {/* STEP 3: Publishing Requirements */}
          {currentStep === 3 && (
            <div className="space-y-6">
              <div className="border-b border-parchment-200 pb-4">
                <h3 className="font-serif text-2xl font-bold text-charcoal-900">
                  Step 3 &bull; Publishing Requirements & Synopsis
                </h3>
                <p className="text-xs sm:text-sm text-charcoal-600 mt-1">
                  Select the services you seek and summarize your book's core premise and themes.
                </p>
              </div>

              {/* Services Checkbox Grid */}
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-charcoal-700 mb-3">
                  Services of Interest (Select all that apply)
                </label>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                  {availableServices.map((service) => {
                    const isChecked = formData.services_required.includes(service);
                    return (
                      <label
                        key={service}
                        className={`flex items-center gap-2.5 p-3 rounded-sm border cursor-pointer select-none transition-all ${
                          isChecked
                            ? 'bg-parchment-100 border-editorial-crimson text-charcoal-950 font-medium'
                            : 'bg-white border-parchment-300 text-charcoal-700 hover:border-charcoal-400'
                        }`}
                      >
                        <input
                          type="checkbox"
                          checked={isChecked}
                          onChange={() => toggleService(service)}
                          className="w-4 h-4 text-editorial-crimson rounded border-parchment-300 focus:ring-editorial-crimson"
                        />
                        <span className="text-xs">{service}</span>
                      </label>
                    );
                  })}
                </div>
              </div>

              {/* Large Textarea: Tell Us About Your Book */}
              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <label className="block text-xs font-semibold uppercase tracking-wider text-charcoal-700">
                    Tell us about your book <span className="text-editorial-crimson">*</span>
                  </label>
                  <span className="text-[11px] text-charcoal-500">
                    {formData.book_description.length} characters
                  </span>
                </div>
                <textarea
                  rows={6}
                  value={formData.book_description}
                  onChange={(e) => updateField('book_description', e.target.value)}
                  placeholder="Describe your book's premise, target readership, themes, your background as an author, and any specific publishing questions or goals..."
                  className={`w-full p-4 bg-white border text-sm text-charcoal-900 rounded-sm focus:outline-none focus:border-editorial-crimson leading-relaxed ${
                    errors.book_description ? 'border-editorial-crimson bg-editorial-crimson/5' : 'border-parchment-300'
                  }`}
                />
                {errors.book_description && (
                  <p className="text-xs text-editorial-crimson mt-1">{errors.book_description}</p>
                )}
              </div>

              {/* Optional Manuscript Upload / Note */}
              <div className="p-4 bg-white border border-parchment-300 rounded-sm">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs font-semibold uppercase tracking-wider text-charcoal-700">
                    Optional Sample or Outline Attachment
                  </span>
                  <span className="text-[10px] text-charcoal-500 uppercase">PDF, DOCX, EPUB (Up to 25MB)</span>
                </div>
                
                {isUploadingFile ? (
                  <div className="flex items-center justify-center p-6 bg-parchment-100 border border-parchment-300 rounded-sm">
                    <Loader2 className="w-5 h-5 text-editorial-crimson animate-spin mr-2" />
                    <span className="text-xs text-charcoal-700 font-medium">Uploading manuscript sample to editorial vault...</span>
                  </div>
                ) : formData.manuscript_file_name ? (
                  <div className="flex items-center justify-between p-3 bg-parchment-100 border border-parchment-300 rounded-sm">
                    <div className="flex items-center gap-2 text-xs text-charcoal-800">
                      <FileCheck className="w-4 h-4 text-editorial-crimson" />
                      <span className="font-medium">{formData.manuscript_file_name}</span>
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        updateField('manuscript_file_name', '');
                        updateField('manuscript_file_url', '');
                      }}
                      className="text-xs text-editorial-crimson hover:underline"
                    >
                      Remove
                    </button>
                  </div>
                ) : (
                  <label className="flex flex-col items-center justify-center p-4 border-2 border-dashed border-parchment-300 hover:border-editorial-crimson/50 rounded-sm cursor-pointer transition-colors">
                    <UploadCloud className="w-6 h-6 text-charcoal-400 mb-1" />
                    <span className="text-xs text-charcoal-700 font-medium">Click to select manuscript sample</span>
                    <span className="text-[10px] text-charcoal-500">You may also transmit the file following our initial evaluation</span>
                    <input
                      type="file"
                      accept=".pdf,.doc,.docx,.epub,.txt"
                      onChange={handleFileUploadSim}
                      className="hidden"
                    />
                  </label>
                )}
              </div>

              {/* Navigation buttons */}
              <div className="pt-6 border-t border-parchment-200 flex items-center justify-between">
                <button
                  type="button"
                  onClick={handleBack}
                  className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-medium text-charcoal-700 hover:text-charcoal-950 uppercase tracking-wider"
                >
                  <ArrowLeft className="w-4 h-4" />
                  <span>Back</span>
                </button>
                <button
                  type="button"
                  onClick={handleNext}
                  className="inline-flex items-center gap-2 px-6 py-3 bg-editorial-crimson text-parchment-50 text-xs font-semibold uppercase tracking-wider hover:bg-editorial-burgundy transition-colors rounded-sm shadow-sm"
                >
                  <span>Review Enquiry Details</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}

          {/* STEP 4: Review & Submit */}
          {currentStep === 4 && (
            <div className="space-y-8">
              <div className="border-b border-parchment-200 pb-4">
                <h3 className="font-serif text-2xl font-bold text-charcoal-900">
                  Step 4 &bull; Review & Formal Submission
                </h3>
                <p className="text-xs sm:text-sm text-charcoal-600 mt-1">
                  Please verify your dossier details prior to transmitting your submission to our acquisitions desk.
                </p>
              </div>

              {submissionError && (
                <div className="p-4 bg-red-50 border-l-4 border-editorial-crimson text-charcoal-900 text-xs flex items-start gap-3">
                  <AlertCircle className="w-5 h-5 text-editorial-crimson shrink-0 mt-0.5" />
                  <div>
                    <div className="font-semibold text-editorial-crimson">Submission Notice</div>
                    <div>{submissionError}</div>
                  </div>
                </div>
              )}

              {/* Summary Cards with Edit Links */}
              <div className="space-y-4">
                
                {/* Section 1 Review */}
                <div className="p-5 bg-white border border-parchment-300 rounded-sm">
                  <div className="flex items-center justify-between border-b border-parchment-200 pb-2 mb-3">
                    <span className="text-xs font-semibold uppercase tracking-wider text-charcoal-700">
                      1. Client Information
                    </span>
                    <button
                      type="button"
                      onClick={() => setCurrentStep(1)}
                      className="text-xs text-editorial-crimson hover:text-editorial-burgundy inline-flex items-center gap-1 font-medium"
                    >
                      <Edit3 className="w-3.5 h-3.5" />
                      <span>Edit</span>
                    </button>
                  </div>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 text-xs">
                    <div>
                      <span className="text-charcoal-500 block">Name:</span>
                      <strong className="text-charcoal-900">{formData.client_name}</strong>
                    </div>
                    <div>
                      <span className="text-charcoal-500 block">Email:</span>
                      <strong className="text-charcoal-900">{formData.email}</strong>
                    </div>
                    <div>
                      <span className="text-charcoal-500 block">Phone:</span>
                      <strong className="text-charcoal-900">{formData.phone}</strong>
                    </div>
                    <div>
                      <span className="text-charcoal-500 block">Location:</span>
                      <strong className="text-charcoal-900">{formData.city}, {formData.country}</strong>
                    </div>
                    <div>
                      <span className="text-charcoal-500 block">Preferred Contact:</span>
                      <strong className="text-charcoal-900">{formData.contact_method}</strong>
                    </div>
                  </div>
                </div>

                {/* Section 2 Review */}
                <div className="p-5 bg-white border border-parchment-300 rounded-sm">
                  <div className="flex items-center justify-between border-b border-parchment-200 pb-2 mb-3">
                    <span className="text-xs font-semibold uppercase tracking-wider text-charcoal-700">
                      2. Book Specifications
                    </span>
                    <button
                      type="button"
                      onClick={() => setCurrentStep(2)}
                      className="text-xs text-editorial-crimson hover:text-editorial-burgundy inline-flex items-center gap-1 font-medium"
                    >
                      <Edit3 className="w-3.5 h-3.5" />
                      <span>Edit</span>
                    </button>
                  </div>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 text-xs">
                    <div className="sm:col-span-2">
                      <span className="text-charcoal-500 block">Title:</span>
                      <strong className="text-charcoal-900 font-serif text-sm">"{formData.book_title}"</strong>
                    </div>
                    <div>
                      <span className="text-charcoal-500 block">Author:</span>
                      <strong className="text-charcoal-900">{formData.author_name}</strong>
                    </div>
                    <div>
                      <span className="text-charcoal-500 block">Genre:</span>
                      <strong className="text-charcoal-900">{formData.genre}</strong>
                    </div>
                    <div>
                      <span className="text-charcoal-500 block">Est. Words:</span>
                      <strong className="text-charcoal-900">{Number(formData.word_count).toLocaleString()} words</strong>
                    </div>
                    <div>
                      <span className="text-charcoal-500 block">Format:</span>
                      <strong className="text-charcoal-900">{formData.publishing_type}</strong>
                    </div>
                    <div>
                      <span className="text-charcoal-500 block">Manuscript Status:</span>
                      <strong className="text-charcoal-900">{formData.manuscript_status}</strong>
                    </div>
                    <div>
                      <span className="text-charcoal-500 block">Copies:</span>
                      <strong className="text-charcoal-900">{formData.copies_required || 'Undecided'}</strong>
                    </div>
                  </div>
                </div>

                {/* Section 3 Review */}
                <div className="p-5 bg-white border border-parchment-300 rounded-sm">
                  <div className="flex items-center justify-between border-b border-parchment-200 pb-2 mb-3">
                    <span className="text-xs font-semibold uppercase tracking-wider text-charcoal-700">
                      3. Requirements & Notes
                    </span>
                    <button
                      type="button"
                      onClick={() => setCurrentStep(3)}
                      className="text-xs text-editorial-crimson hover:text-editorial-burgundy inline-flex items-center gap-1 font-medium"
                    >
                      <Edit3 className="w-3.5 h-3.5" />
                      <span>Edit</span>
                    </button>
                  </div>
                  <div className="space-y-3 text-xs">
                    <div>
                      <span className="text-charcoal-500 block mb-1">Services Requested:</span>
                      <div className="flex flex-wrap gap-1.5">
                        {formData.services_required.map((s) => (
                          <span key={s} className="px-2.5 py-1 bg-parchment-100 border border-parchment-300 text-charcoal-800 rounded-sm text-[11px] font-medium">
                            {s}
                          </span>
                        ))}
                      </div>
                    </div>
                    <div>
                      <span className="text-charcoal-500 block mb-1">Synopsis:</span>
                      <p className="text-charcoal-700 italic bg-parchment-50 p-3 border border-parchment-200 rounded-sm leading-relaxed whitespace-pre-wrap">
                        {formData.book_description}
                      </p>
                    </div>
                    {formData.manuscript_file_name && (
                      <div>
                        <span className="text-charcoal-500 block">Attached File:</span>
                        <strong className="text-charcoal-900">{formData.manuscript_file_name}</strong>
                      </div>
                    )}
                  </div>
                </div>

              </div>

              {/* Confidentiality & Legal Notice */}
              <div className="text-[11px] text-charcoal-500 leading-normal border-t border-parchment-200 pt-4">
                By submitting this enquiry, you retain 100% of your copyright. All materials submitted to {publisherConfig.name} are held under strict non-disclosure terms. We will never share or distribute your synopsis or manuscript without written consent.
              </div>

              {/* Action buttons */}
              <div className="pt-4 border-t border-parchment-200 flex items-center justify-between">
                <button
                  type="button"
                  disabled={isSubmitting}
                  onClick={handleBack}
                  className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-medium text-charcoal-700 hover:text-charcoal-950 uppercase tracking-wider"
                >
                  <ArrowLeft className="w-4 h-4" />
                  <span>Back</span>
                </button>

                <button
                  type="button"
                  disabled={isSubmitting}
                  onClick={handleSubmit}
                  className="inline-flex items-center gap-2.5 px-8 py-4 bg-editorial-crimson text-parchment-50 text-xs sm:text-sm font-semibold uppercase tracking-wider hover:bg-editorial-burgundy disabled:opacity-50 transition-all rounded-sm shadow-lift hover:shadow-elevated"
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      <span>Transmitting Dossier...</span>
                    </>
                  ) : (
                    <>
                      <span>Submit Publishing Enquiry</span>
                      <ArrowRight className="w-4 h-4" />
                    </>
                  )}
                </button>
              </div>
            </div>
          )}

          {/* STEP 5: Success & Confirmation State */}
          {currentStep === 5 && (
            <div className="text-center py-8 space-y-6 animate-fade-up">
              <div className="w-16 h-16 mx-auto rounded-full bg-editorial-crimson/10 border-2 border-editorial-crimson flex items-center justify-center text-editorial-crimson">
                <CheckCircle className="w-8 h-8 stroke-[1.5]" />
              </div>

              <div className="max-w-xl mx-auto space-y-3">
                <div className="text-xs font-mono uppercase tracking-widest text-charcoal-500">
                  Submission Reference: <strong className="text-editorial-crimson text-sm font-bold">{submittedId}</strong>
                  {submittedAt && (
                    <span className="block text-[10px] text-charcoal-400 mt-0.5">
                      Recorded: {new Date(submittedAt).toLocaleString()}
                    </span>
                  )}
                </div>

                <h3 className="font-serif text-3xl sm:text-4xl font-normal text-charcoal-950">
                  Thank you for your enquiry. Our publishing team will review your details and contact you shortly.
                </h3>

                <p className="text-sm text-charcoal-600 leading-relaxed pt-2">
                  An intake confirmation has been dispatched to <strong>{formData.email}</strong> and the complete editorial dossier has been delivered directly to our acquisitions desk.
                </p>
              </div>

              {/* What Happens Next Editorial Card */}
              <div className="text-left max-w-lg mx-auto bg-white border border-parchment-300 p-6 rounded-sm space-y-3">
                <div className="text-xs font-semibold uppercase tracking-wider text-charcoal-800 border-b border-parchment-200 pb-2">
                  What to Expect Next
                </div>
                <div className="space-y-2 text-xs text-charcoal-600 leading-relaxed">
                  <div className="flex items-start gap-2">
                    <span className="font-mono font-bold text-editorial-crimson">01.</span>
                    <span>An assigned senior editor reads your synopsis and assesses genre benchmarks.</span>
                  </div>
                  <div className="flex items-start gap-2">
                    <span className="font-mono font-bold text-editorial-crimson">02.</span>
                    <span>We schedule a direct consultation via your preferred contact method ({formData.contact_method}).</span>
                  </div>
                  <div className="flex items-start gap-2">
                    <span className="font-mono font-bold text-editorial-crimson">03.</span>
                    <span>You receive our formal editorial memorandum, production timetable, and bespoke proposal.</span>
                  </div>
                </div>
              </div>

              <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-4">
                <button
                  type="button"
                  onClick={resetForm}
                  className="px-6 py-3 text-xs font-semibold uppercase tracking-wider text-charcoal-800 bg-parchment-100 hover:bg-parchment-200 border border-parchment-300 rounded-sm transition-colors"
                >
                  Submit Another Manuscript
                </button>
                <a
                  href="#services"
                  className="px-6 py-3 text-xs font-semibold uppercase tracking-wider text-parchment-50 bg-editorial-crimson hover:bg-editorial-burgundy rounded-sm transition-colors"
                >
                  Explore Publishing Services
                </a>
              </div>

            </div>
          )}

        </div>

      </div>
    </section>
  );
};
