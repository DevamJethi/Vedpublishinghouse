import React, { useState, useEffect } from 'react';
import { apiUrl } from '../lib/api';
import {
  CheckCircle,
  ArrowRight,
  ArrowLeft,
  Loader2,
  AlertCircle,
  Edit3,
  UploadCloud,
  FileCheck,
  Shield,
  MessageCircle,
} from 'lucide-react';
import { publisherConfig } from '../../publisher.config';
import { EnquiryFormData, FormStep, ContactMethod } from '../types';

const INITIAL_FORM_STATE: EnquiryFormData = {
  client_name: '',
  email: '',
  phone: '+91 ',
  city: '',
  country: 'India',
  contact_method: 'WhatsApp',

  book_title: '',
  author_name: '',
  genre: 'Academic & Research Monograph',
  word_count: '',
  language: 'Gujarati',
  manuscript_status: 'Complete Manuscript Ready',
  copies_required: '500 Copies',
  publishing_type: 'Book Publishing with Official ISBN',

  services_required: [
    'Book Publishing (with ISBN)',
    'High Quality Printing',
    'Strong & Durable Binding',
  ],
  book_description: '',
  manuscript_file_name: '',
};

const STORAGE_KEY = 'ved_publishing_enquiry_draft_v2';

export const EnquiryForm: React.FC = () => {
  const [currentStep, setCurrentStep] = useState<FormStep>(1);
  const [formData, setFormData] = useState<EnquiryFormData>(() => {
    try {
      const saved = sessionStorage.getItem(STORAGE_KEY);
      if (saved) return JSON.parse(saved);
    } catch {
      // fallback
    }
    return INITIAL_FORM_STATE;
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isUploadingFile, setIsUploadingFile] = useState(false);
  const [submissionError, setSubmissionError] = useState<string | null>(null);
  const [submittedId, setSubmittedId] = useState<string | null>(null);
  const [submittedAt, setSubmittedAt] = useState<string | null>(null);

  useEffect(() => {
    if (currentStep !== 5) {
      try {
        sessionStorage.setItem(STORAGE_KEY, JSON.stringify(formData));
      } catch {
        // ignore quota
      }
    }
  }, [formData, currentStep]);

  const updateField = <K extends keyof EnquiryFormData>(key: K, value: EnquiryFormData[K]) => {
    setFormData((prev) => ({ ...prev, [key]: value }));
    setSubmissionError(null);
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

  const validateStep1 = (): boolean => {
    const errs: Record<string, string> = {};
    if (!formData.client_name.trim()) errs.client_name = 'Please provide your full legal name.';
    if (!formData.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      errs.email = 'Please provide a valid email address.';
    }
    if (!formData.phone.trim() || formData.phone.trim().length < 8) {
      errs.phone = 'Please enter a valid phone or WhatsApp number.';
    }
    if (!formData.city.trim()) errs.city = 'Please specify your city/town.';

    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const validateStep2 = (): boolean => {
    const errs: Record<string, string> = {};
    if (!formData.book_title.trim()) errs.book_title = 'Please provide the title of your book or thesis.';
    if (!formData.author_name.trim()) errs.author_name = 'Please specify the author or researcher name.';
    if (!formData.language.trim()) errs.language = 'Manuscript language is required.';
    const wordCount = Number(formData.word_count);
    if (!Number.isFinite(wordCount) || wordCount < 500) {
      errs.word_count = 'Please enter an estimated word count of at least 500.';
    }

    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const validateStep3 = (): boolean => {
    const errs: Record<string, string> = {};
    if (!formData.book_description.trim() || formData.book_description.trim().length < 15) {
      errs.book_description = 'Please provide a short synopsis or description of your requirements (at least 15 characters).';
    }
    if (formData.services_required.length === 0) {
      errs.services_required = 'Please select at least one publishing service.';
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
      const response = await fetch(apiUrl('/api/enquiries'), {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      const result = await response.json().catch(() => ({}));

      if (response.ok && result.success) {
        setSubmittedId(result.enquiryId);
        setSubmittedAt(result.submissionDate || new Date().toISOString());
        setCurrentStep(5);
        sessionStorage.removeItem(STORAGE_KEY);
      } else {
        if (result.errors && typeof result.errors === 'object') {
          setErrors(result.errors);
          if (result.errors.client_name || result.errors.email || result.errors.phone || result.errors.city) {
            setCurrentStep(1);
          } else if (result.errors.book_title || result.errors.author_name || result.errors.word_count || result.errors.language) {
            setCurrentStep(2);
          } else if (result.errors.services_required || result.errors.book_description) {
            setCurrentStep(3);
          }
        }
        setSubmissionError(
          result.message || 'We could not submit your enquiry. Please fill in the form again and retry.'
        );
      }
    } catch {
      setSubmissionError(
        'We could not connect to the publishing desk. Please fill in the form again and retry.'
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleFileUploadSim = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const formattedName = `${file.name} (${(file.size / (1024 * 1024)).toFixed(2)} MB)`;
    updateField('manuscript_file_name', formattedName);

    const reader = new FileReader();
    reader.onload = async () => {
      setIsUploadingFile(true);
      try {
        const base64 = reader.result as string;
        const res = await fetch(apiUrl('/api/upload'), {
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
        console.warn('Could not upload file directly:', err);
      } finally {
        setIsUploadingFile(false);
      }
    };
    reader.readAsDataURL(file);
  };

  const resetForm = () => {
    setFormData(INITIAL_FORM_STATE);
    setErrors({});
    setSubmissionError(null);
    setSubmittedId(null);
    setSubmittedAt(null);
    setCurrentStep(1);
  };

  const availableServices = [
    {
      name: 'Book Publishing (with ISBN)',
      desc: 'Official registered ISBN & cataloging',
    },
    {
      name: 'High Quality Printing',
      desc: 'Crisp HD print on fine paper stock',
    },
    {
      name: 'Strong & Durable Binding',
      desc: 'Reinforced smyth-sewn or hardcover',
    },
    {
      name: 'Thesis / Project Printing',
      desc: 'University format & gold foil embossing',
    },
    {
      name: 'Custom Design & Layout',
      desc: 'Front/back cover artwork & typesetting',
    },
  ];

  return (
    <section id="enquiry" className="py-16 md:py-24 bg-white border-b border-slate-100 relative">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center mb-10">
          <div className="inline-flex items-center gap-2 py-1 px-3 bg-blue-50 text-brand-blue text-xs font-bold rounded-full mb-3">
            <span>CLIENT PUBLISHING INTAKE</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-charcoal-900 tracking-tight">
            Idea તમારું – <span className="text-brand-blue">Publishing અમારું!</span>
          </h2>
          <p className="mt-3 text-sm sm:text-base text-charcoal-600 max-w-xl mx-auto">
            Fill in your details below. Once submitted, your complete requirements are immediately sent to{' '}
            <strong className="text-brand-blue font-semibold">{publisherConfig.contact.email}</strong>.
          </p>
        </div>

        {/* Form Container */}
        <div className="bg-slate-50 border border-slate-200 rounded-3xl p-6 sm:p-10 shadow-elevated relative overflow-hidden">
          
          {/* Stepper Indicator (1 - 4) */}
          {currentStep < 5 && (
            <div className="mb-8 pb-6 border-b border-slate-200">
              <div className="flex items-center justify-between">
                {[
                  { step: 1, label: 'Author Info' },
                  { step: 2, label: 'Book Details' },
                  { step: 3, label: 'Services' },
                  { step: 4, label: 'Review' },
                ].map((s) => (
                  <div key={s.step} className="flex flex-col items-center flex-1 relative">
                    <div
                      className={`w-9 h-9 rounded-full flex items-center justify-center font-bold text-xs transition-all duration-200 ${
                        currentStep === s.step
                          ? 'bg-brand-blue text-white ring-4 ring-blue-100 shadow-sm'
                          : currentStep > s.step
                          ? 'bg-emerald-500 text-white'
                          : 'bg-white text-slate-400 border border-slate-200'
                      }`}
                    >
                      {currentStep > s.step ? <CheckCircle className="w-4 h-4" /> : s.step}
                    </div>
                    <span
                      className={`text-[11px] mt-1.5 font-medium hidden sm:block ${
                        currentStep === s.step
                          ? 'text-brand-blue font-bold'
                          : currentStep > s.step
                          ? 'text-emerald-700'
                          : 'text-slate-400'
                      }`}
                    >
                          {s.label}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Submission Error Banner */}
          {submissionError && (
            <div role="alert" className="mb-6 p-4 bg-red-50 border border-red-200 text-red-700 rounded-xl text-xs flex items-center gap-3">
              <AlertCircle className="w-4 h-4 text-red-500 shrink-0" />
              <span>{submissionError}</span>
            </div>
          )}

          {/* STEP 1: Author & Contact Information */}
          {currentStep === 1 && (
            <div className="space-y-6 animate-fade-up">
              <div>
                <h3 className="font-serif text-xl font-bold text-charcoal-900">
                  Step 1: Author & Contact Information
                </h3>
                <p className="text-xs text-charcoal-500 mt-0.5">
                  Contact details will be used for official correspondence.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label className="block text-xs font-bold text-charcoal-800 mb-1.5">
                    Author / Client Legal Name *
                  </label>
                  <input
                    type="text"
                    value={formData.client_name}
                    onChange={(e) => updateField('client_name', e.target.value)}
                    placeholder="e.g. Haresh Dayatar / Rajesh Patel"
                    className={`w-full px-4 py-2.5 bg-white border rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-brand-blue/20 transition-all ${
                      errors.client_name ? 'border-red-400' : 'border-slate-200 focus:border-brand-blue'
                    }`}
                  />
                  {errors.client_name && (
                    <p className="text-red-500 text-xs mt-1">{errors.client_name}</p>
                  )}
                </div>

                <div>
                  <label className="block text-xs font-bold text-charcoal-800 mb-1.5">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    value={formData.email}
                    onChange={(e) => updateField('email', e.target.value)}
                    placeholder="e.g. author@example.com"
                    className={`w-full px-4 py-2.5 bg-white border rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-brand-blue/20 transition-all ${
                      errors.email ? 'border-red-400' : 'border-slate-200 focus:border-brand-blue'
                    }`}
                  />
                  {errors.email && (
                    <p className="text-red-500 text-xs mt-1">{errors.email}</p>
                  )}
                </div>

                <div>
                  <label className="block text-xs font-bold text-charcoal-800 mb-1.5">
                    Phone / WhatsApp Number *
                  </label>
                  <input
                    type="tel"
                    value={formData.phone}
                    onChange={(e) => updateField('phone', e.target.value)}
                    placeholder="+91 98765 43210"
                    className={`w-full px-4 py-2.5 bg-white border rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-brand-blue/20 transition-all ${
                      errors.phone ? 'border-red-400' : 'border-slate-200 focus:border-brand-blue'
                    }`}
                  />
                  {errors.phone && (
                    <p className="text-red-500 text-xs mt-1">{errors.phone}</p>
                  )}
                </div>

                <div>
                  <label className="block text-xs font-bold text-charcoal-800 mb-1.5">
                    City / State *
                  </label>
                  <input
                    type="text"
                    value={formData.city}
                    onChange={(e) => updateField('city', e.target.value)}
                    placeholder="e.g. Ahmedabad, Gujarat"
                    className={`w-full px-4 py-2.5 bg-white border rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-brand-blue/20 transition-all ${
                      errors.city ? 'border-red-400' : 'border-slate-200 focus:border-brand-blue'
                    }`}
                  />
                  {errors.city && (
                    <p className="text-red-500 text-xs mt-1">{errors.city}</p>
                  )}
                </div>

                <div className="sm:col-span-2">
                  <label className="block text-xs font-bold text-charcoal-800 mb-1.5">
                    Preferred Communication Method
                  </label>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                    {(['WhatsApp', 'Phone', 'Email', 'Video Call'] as ContactMethod[]).map((method) => (
                      <label
                        key={method}
                        className={`flex items-center gap-2 p-3 rounded-xl border cursor-pointer transition-all ${
                          formData.contact_method === method
                            ? 'bg-blue-50 border-brand-blue text-brand-blue font-bold'
                            : 'bg-white border-slate-200 text-charcoal-700 hover:bg-slate-100'
                        }`}
                      >
                        <input
                          type="radio"
                          name="contact_method"
                          value={method}
                          checked={formData.contact_method === method}
                          onChange={() => updateField('contact_method', method)}
                          className="sr-only"
                        />
                        <span className="text-xs">{method}</span>
                      </label>
                    ))}
                  </div>
                </div>
              </div>

              <div className="pt-4 flex justify-end">
                <button
                  type="button"
                  onClick={handleNext}
                  className="inline-flex items-center gap-2 px-7 py-3 bg-brand-blue hover:bg-brand-blueHover text-white text-xs font-bold rounded-lg shadow-sm transition-all"
                >
                  <span>Continue to Book Details</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}

          {/* STEP 2: Book / Project Details */}
          {currentStep === 2 && (
            <div className="space-y-6 animate-fade-up">
              <div>
                <h3 className="font-serif text-xl font-bold text-charcoal-900">
                  Step 2: Book / Academic Project Specifications
                </h3>
                <p className="text-xs text-charcoal-500 mt-0.5">
                  Specify details about your book, thesis, or project.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label className="block text-xs font-bold text-charcoal-800 mb-1.5">
                    Working Book or Thesis Title *
                  </label>
                  <input
                    type="text"
                    value={formData.book_title}
                    onChange={(e) => updateField('book_title', e.target.value)}
                    placeholder="e.g. Gujarat's Literary Heritage / PhD Thesis"
                    className={`w-full px-4 py-2.5 bg-white border rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-brand-blue/20 transition-all ${
                      errors.book_title ? 'border-red-400' : 'border-slate-200 focus:border-brand-blue'
                    }`}
                  />
                  {errors.book_title && (
                    <p className="text-red-500 text-xs mt-1">{errors.book_title}</p>
                  )}
                </div>

                <div>
                  <label className="block text-xs font-bold text-charcoal-800 mb-1.5">
                    Author / Pen Name on Cover *
                  </label>
                  <input
                    type="text"
                    value={formData.author_name}
                    onChange={(e) => updateField('author_name', e.target.value)}
                    placeholder="Name as it will appear on cover"
                    className={`w-full px-4 py-2.5 bg-white border rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-brand-blue/20 transition-all ${
                      errors.author_name ? 'border-red-400' : 'border-slate-200 focus:border-brand-blue'
                    }`}
                  />
                  {errors.author_name && (
                    <p className="text-red-500 text-xs mt-1">{errors.author_name}</p>
                  )}
                </div>

                <div>
                  <label className="block text-xs font-bold text-charcoal-800 mb-1.5">
                    Category / Genre *
                  </label>
                  <select
                    value={formData.genre}
                    onChange={(e) => updateField('genre', e.target.value)}
                    className="w-full px-4 py-2.5 bg-white border border-slate-200 rounded-xl text-sm focus:outline-none focus:border-brand-blue"
                  >
                    {publisherConfig.genres.map((g) => (
                      <option key={g} value={g}>
                        {g}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-charcoal-800 mb-1.5">
                    Manuscript Language *
                  </label>
                  <select
                    value={formData.language}
                    onChange={(e) => updateField('language', e.target.value)}
                    className="w-full px-4 py-2.5 bg-white border border-slate-200 rounded-xl text-sm focus:outline-none focus:border-brand-blue"
                  >
                    <option value="Gujarati">Gujarati (ગુજરાતી)</option>
                    <option value="English">English</option>
                    <option value="Hindi">Hindi (हिन्दी)</option>
                    <option value="Sanskrit">Sanskrit (संस्कृतम्)</option>
                    <option value="Multilingual">Bilingual / Multilingual</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-charcoal-800 mb-1.5">
                    Estimated Word / Page Count
                  </label>
                  <input
                    type="number"
                    min="500"
                    step="1"
                    value={formData.word_count}
                    onChange={(e) => updateField('word_count', e.target.value === '' ? '' : Number(e.target.value))}
                    placeholder="e.g. 45000"
                    className={`w-full px-4 py-2.5 bg-white border rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-brand-blue/20 transition-all ${
                      errors.word_count ? 'border-red-400' : 'border-slate-200 focus:border-brand-blue'
                    }`}
                  />
                  {errors.word_count && (
                    <p className="text-red-500 text-xs mt-1">{errors.word_count}</p>
                  )}
                </div>

                <div>
                  <label className="block text-xs font-bold text-charcoal-800 mb-1.5">
                    Manuscript Current Status
                  </label>
                  <select
                    value={formData.manuscript_status}
                    onChange={(e) => updateField('manuscript_status', e.target.value)}
                    className="w-full px-4 py-2.5 bg-white border border-slate-200 rounded-xl text-sm focus:outline-none focus:border-brand-blue"
                  >
                    {publisherConfig.manuscriptStatuses.map((s) => (
                      <option key={s} value={s}>
                        {s}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="pt-4 flex items-center justify-between border-t border-slate-200">
                <button
                  type="button"
                  onClick={handleBack}
                  className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-bold text-charcoal-600 hover:text-charcoal-900"
                >
                  <ArrowLeft className="w-4 h-4" />
                  <span>Back</span>
                </button>
                <button
                  type="button"
                  onClick={handleNext}
                  className="inline-flex items-center gap-2 px-7 py-3 bg-brand-blue hover:bg-brand-blueHover text-white text-xs font-bold rounded-lg shadow-sm transition-all"
                >
                  <span>Continue to Services</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}

          {/* STEP 3: Services Required & Synopsis */}
          {currentStep === 3 && (
            <div className="space-y-6 animate-fade-up">
              <div>
                <h3 className="font-serif text-xl font-bold text-charcoal-900">
                  Step 3: Required Services & Synopsis
                </h3>
                <p className="text-xs text-charcoal-500 mt-0.5">
                  Select services and describe your work.
                </p>
              </div>

              {/* Poster Services Checkboxes */}
              <div>
                <label className="block text-xs font-bold text-charcoal-800 mb-2">
                  Select Required Services *
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {availableServices.map((srv) => {
                    const isSelected = formData.services_required.includes(srv.name);
                    return (
                      <div
                        key={srv.name}
                        onClick={() => toggleService(srv.name)}
                        className={`p-3.5 rounded-xl border cursor-pointer transition-all flex items-start gap-3 ${
                          isSelected
                            ? 'bg-blue-50/80 border-brand-blue shadow-sm'
                            : 'bg-white border-slate-200 hover:border-slate-300'
                        }`}
                      >
                        <input
                          type="checkbox"
                          checked={isSelected}
                          onChange={() => {}}
                          className="mt-0.5 rounded text-brand-blue focus:ring-brand-blue h-4 w-4"
                        />
                        <div>
                          <div className="text-xs font-bold text-charcoal-900">
                            {srv.name}
                          </div>
                          <div className="text-[11px] text-charcoal-500 mt-0.5">
                            {srv.desc}
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
                {errors.services_required && (
                  <p className="text-red-500 text-xs mt-1">{errors.services_required}</p>
                )}
              </div>

              {/* Synopsis / Description */}
              <div>
                <label className="block text-xs font-bold text-charcoal-800 mb-1.5">
                  Book Synopsis / Project Description / Special Requirements *
                </label>
                <textarea
                  rows={4}
                  value={formData.book_description}
                  onChange={(e) => updateField('book_description', e.target.value)}
                  placeholder="Provide a brief summary of your book, target readers, thesis subject, or any specific printing requirements..."
                  className={`w-full px-4 py-3 bg-white border rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-brand-blue/20 transition-all leading-relaxed ${
                    errors.book_description ? 'border-red-400' : 'border-slate-200 focus:border-brand-blue'
                  }`}
                />
                {errors.book_description && (
                  <p className="text-red-500 text-xs mt-1">{errors.book_description}</p>
                )}
              </div>

              {/* Optional File Upload */}
              <div className="p-4 bg-white border border-dashed border-slate-300 rounded-xl">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-blue-50 text-brand-blue flex items-center justify-center">
                      <UploadCloud className="w-5 h-5" />
                    </div>
                    <div>
                      <div className="text-xs font-bold text-charcoal-800">
                        Attach Sample Chapter or Proposal (Optional)
                      </div>
                      <div className="text-[11px] text-charcoal-500">
                        DOC, DOCX, PDF, or RTF (Max 15MB)
                      </div>
                    </div>
                  </div>

                  <label className="cursor-pointer px-4 py-2 bg-slate-100 hover:bg-slate-200 text-charcoal-700 text-xs font-bold rounded-lg transition-colors">
                    <span>{isUploadingFile ? 'Uploading...' : formData.manuscript_file_name ? 'Change File' : 'Browse File'}</span>
                    <input
                      type="file"
                      accept=".pdf,.doc,.docx,.rtf,.txt"
                      onChange={handleFileUploadSim}
                      disabled={isUploadingFile}
                      className="sr-only"
                    />
                  </label>
                </div>

                {formData.manuscript_file_name && (
                  <div className="mt-3 pt-3 border-t border-slate-100 flex items-center gap-2 text-xs text-emerald-700 font-medium">
                    <FileCheck className="w-4 h-4 text-emerald-600" />
                    <span>Attached: {formData.manuscript_file_name}</span>
                  </div>
                )}
              </div>

              <div className="pt-4 flex items-center justify-between border-t border-slate-200">
                <button
                  type="button"
                  onClick={handleBack}
                  className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-bold text-charcoal-600 hover:text-charcoal-900"
                >
                  <ArrowLeft className="w-4 h-4" />
                  <span>Back</span>
                </button>
                <button
                  type="button"
                  onClick={handleNext}
                  className="inline-flex items-center gap-2 px-7 py-3 bg-brand-blue hover:bg-brand-blueHover text-white text-xs font-bold rounded-lg shadow-sm transition-all"
                >
                  <span>Review & Confirm</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}

          {/* STEP 4: Review Dossier & Submit */}
          {currentStep === 4 && (
            <div className="space-y-6 animate-fade-up">
              <div>
                <h3 className="font-serif text-xl font-bold text-charcoal-900">
                  Step 4: Review Your Publishing Dossier
                </h3>
                <p className="text-xs text-charcoal-500 mt-0.5">
                  ચકાસણી — Please review the details before transmitting them to the publisher's email.
                </p>
              </div>

              {/* Review Summary Cards */}
              <div className="space-y-4 text-xs">
                {/* Author Details Box */}
                <div className="p-4 bg-white rounded-xl border border-slate-200">
                  <div className="flex items-center justify-between mb-2 pb-2 border-b border-slate-100">
                    <span className="font-bold text-charcoal-900 uppercase tracking-wider">
                      Author & Contact Information
                    </span>
                    <button
                      type="button"
                      onClick={() => setCurrentStep(1)}
                      className="text-brand-blue hover:underline flex items-center gap-1 font-bold text-[11px]"
                    >
                      <Edit3 className="w-3 h-3" />
                      <span>Edit</span>
                    </button>
                  </div>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                    <div>
                      <span className="text-slate-500 block">Name:</span>
                      <strong className="text-charcoal-900">{formData.client_name}</strong>
                    </div>
                    <div>
                      <span className="text-slate-500 block">Email:</span>
                      <strong className="text-charcoal-900">{formData.email}</strong>
                    </div>
                    <div>
                      <span className="text-slate-500 block">Phone:</span>
                      <strong className="text-charcoal-900">{formData.phone}</strong>
                    </div>
                    <div>
                      <span className="text-slate-500 block">City:</span>
                      <strong className="text-charcoal-900">{formData.city}</strong>
                    </div>
                  </div>
                </div>

                {/* Book Details Box */}
                <div className="p-4 bg-white rounded-xl border border-slate-200">
                  <div className="flex items-center justify-between mb-2 pb-2 border-b border-slate-100">
                    <span className="font-bold text-charcoal-900 uppercase tracking-wider">
                      Book & Academic Specifications
                    </span>
                    <button
                      type="button"
                      onClick={() => setCurrentStep(2)}
                      className="text-brand-blue hover:underline flex items-center gap-1 font-bold text-[11px]"
                    >
                      <Edit3 className="w-3 h-3" />
                      <span>Edit</span>
                    </button>
                  </div>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                    <div className="col-span-2">
                      <span className="text-slate-500 block">Title:</span>
                      <strong className="text-charcoal-900 font-serif text-sm">
                        "{formData.book_title}"
                      </strong>
                    </div>
                    <div>
                      <span className="text-slate-500 block">Author on Cover:</span>
                      <strong className="text-charcoal-900">{formData.author_name}</strong>
                    </div>
                    <div>
                      <span className="text-slate-500 block">Language:</span>
                      <strong className="text-charcoal-900">{formData.language}</strong>
                    </div>
                    <div>
                      <span className="text-slate-500 block">Category:</span>
                      <strong className="text-charcoal-900">{formData.genre}</strong>
                    </div>
                    <div>
                      <span className="text-slate-500 block">Volume/Pages:</span>
                      <strong className="text-charcoal-900">{formData.word_count || 'Standard'}</strong>
                    </div>
                  </div>
                </div>

                {/* Services Box */}
                <div className="p-4 bg-white rounded-xl border border-slate-200">
                  <div className="flex items-center justify-between mb-2 pb-2 border-b border-slate-100">
                    <span className="font-bold text-charcoal-900 uppercase tracking-wider">
                      Requested Services & Synopsis
                    </span>
                    <button
                      type="button"
                      onClick={() => setCurrentStep(3)}
                      className="text-brand-blue hover:underline flex items-center gap-1 font-bold text-[11px]"
                    >
                      <Edit3 className="w-3 h-3" />
                      <span>Edit</span>
                    </button>
                  </div>
                  <div className="space-y-3">
                    <div className="flex flex-wrap gap-1.5">
                      {formData.services_required.map((s) => (
                        <span
                          key={s}
                          className="px-2.5 py-1 bg-blue-50 border border-blue-200 text-brand-blue rounded-lg text-[11px] font-bold"
                        >
                          {s}
                        </span>
                      ))}
                    </div>
                    <div>
                      <span className="text-slate-500 block mb-1">Synopsis / Overview:</span>
                      <p className="text-charcoal-800 bg-slate-50 p-3 rounded-lg border border-slate-100 italic leading-relaxed whitespace-pre-wrap">
                        {formData.book_description}
                      </p>
                    </div>
                    {formData.manuscript_file_name && (
                      <div className="text-emerald-700 font-semibold">
                        📎 Attached File: {formData.manuscript_file_name}
                      </div>
                    )}
                  </div>
                </div>
              </div>

              {/* Destination & Confidentiality Notice */}
              <div className="p-4 rounded-xl bg-blue-50/70 border border-blue-100 text-xs text-charcoal-700 space-y-1.5">
                <div className="flex items-center gap-2 text-brand-blue font-bold">
                  <Shield className="w-4 h-4" />
                  <span>Direct Delivery & 100% Copyright Preservation</span>
                </div>
                <p className="text-slate-600 leading-relaxed">
                  Upon submission, your enquiry is instantly routed to{' '}
                  <strong className="text-brand-blue">{publisherConfig.contact.email}</strong>. You retain 100% copyright over your manuscript and ideas under Ved Publishing House's author protection charter.
                </p>
              </div>

              {/* Submit Buttons */}
              <div className="pt-4 flex items-center justify-between border-t border-slate-200">
                <button
                  type="button"
                  disabled={isSubmitting}
                  onClick={handleBack}
                  className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-bold text-charcoal-600 hover:text-charcoal-900"
                >
                  <ArrowLeft className="w-4 h-4" />
                  <span>Back</span>
                </button>

                <button
                  type="button"
                  disabled={isSubmitting}
                  onClick={handleSubmit}
                  className="inline-flex items-center gap-2 px-8 py-4 bg-brand-blue hover:bg-brand-blueHover text-white text-sm font-bold rounded-xl shadow-lift hover:shadow-elevated transition-all disabled:opacity-50"
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      <span>Sending to Publisher Email...</span>
                    </>
                  ) : (
                    <>
                      <span>Submit Details to Publisher</span>
                      <ArrowRight className="w-4 h-4" />
                    </>
                  )}
                </button>
              </div>
            </div>
          )}

          {/* STEP 5: Success & Direct WhatsApp Confirmation */}
          {currentStep === 5 && (
            <div className="text-center py-8 space-y-6 animate-fade-up">
              <div className="w-16 h-16 mx-auto rounded-full bg-emerald-100 border-2 border-emerald-500 flex items-center justify-center text-emerald-600 shadow-sm">
                <CheckCircle className="w-8 h-8" />
              </div>

              <div className="max-w-xl mx-auto space-y-3">
                <div className="inline-flex items-center gap-3">
                  <div className="px-3 py-1 rounded-full bg-blue-50 text-brand-blue text-xs font-mono font-bold">
                    Reference ID: {submittedId}
                  </div>
                  {submittedAt && (
                    <span className="text-[11px] text-slate-500">
                      Logged: {new Date(submittedAt).toLocaleTimeString()}
                    </span>
                  )}
                </div>

                <h3 className="font-serif text-3xl sm:text-4xl font-bold text-charcoal-900">
                  Thank You! Your Details Have Been Dispatched.
                </h3>

                <p className="text-sm text-charcoal-600 leading-relaxed pt-1">
                  Your complete publishing requirements have been successfully sent to{' '}
                  <strong className="text-brand-blue">{publisherConfig.contact.email}</strong>. Our editorial team will review your book details promptly.
                </p>
              </div>

              {/* Direct WhatsApp Quick Chat with Dr. Haresh */}
              <div className="max-w-md mx-auto p-5 bg-emerald-50 border border-emerald-200 rounded-2xl text-left space-y-3 shadow-sm">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2.5 text-emerald-800 font-bold text-sm">
                    <MessageCircle className="w-5 h-5 text-emerald-600" />
                    <span>Instant WhatsApp Connect</span>
                  </div>
                  <span className="text-[10px] font-bold bg-emerald-200/70 text-emerald-900 px-2 py-0.5 rounded-full">
                    Recommended
                  </span>
                </div>
                <p className="text-xs text-emerald-800/90 leading-relaxed">
                  Connect immediately with <strong>Dr. Haresh B. Dayatar</strong> on WhatsApp regarding your submission.
                </p>
                <a
                  href={`https://wa.me/917621870709?text=Hello%20Dr.%20Haresh,%20I%20have%20submitted%20my%20book%20publishing%20enquiry%20(Ref:%20${submittedId})%20for%20'%20${encodeURIComponent(formData.book_title)}%20'.`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs transition-colors shadow-sm"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>Chat with Director on WhatsApp</span>
                </a>
              </div>

              {/* Action Buttons */}
              <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-4">
                <button
                  type="button"
                  onClick={resetForm}
                  className="px-6 py-3 text-xs font-bold text-charcoal-700 bg-white hover:bg-slate-100 border border-slate-200 rounded-lg transition-colors"
                >
                  Submit Another Manuscript
                </button>
              </div>
            </div>
          )}

        </div>

      </div>
    </section>
  );
};
