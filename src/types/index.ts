export type ContactMethod = 'Email' | 'Phone' | 'Video Call' | 'WhatsApp';

export interface EnquiryFormData {
  // Step 1: Client Information
  client_name: string;
  email: string;
  phone: string;
  city: string;
  country: string;
  contact_method: ContactMethod;

  // Step 2: Book Information
  book_title: string;
  author_name: string;
  genre: string;
  word_count: number | string;
  language: string;
  manuscript_status: string;
  copies_required: string;
  publishing_type: string;

  // Step 3: Publishing Requirements
  services_required: string[];
  book_description: string;
  manuscript_file_name?: string;
  manuscript_file_url?: string;
}

export type FormStep = 1 | 2 | 3 | 4 | 5; // 5 is submitted confirmation

export interface EnquiryRecord extends EnquiryFormData {
  id: string;
  created_at: string;
  status: 'New' | 'Contacted' | 'In Discussion' | 'Published' | 'Closed';
  admin_notes?: string;
}

export interface AdminStats {
  total: number;
  new: number;
  contacted: number;
  inDiscussion: number;
  published: number;
  closed: number;
  totalWordsEstimated: number;
}

export interface EmailOutboxItem {
  id: string;
  enquiry_id: string;
  sent_at: string;
  recipient: string;
  subject: string;
  status: 'SENT_MOCK' | 'SENT_RESEND' | 'SENT_SMTP' | 'FAILED';
  preview_html?: string;
  error?: string;
}
