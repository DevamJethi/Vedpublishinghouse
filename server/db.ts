import fs from 'fs';
import path from 'path';
import crypto from 'crypto';

export type EnquiryStatus = 'New' | 'Contacted' | 'In Discussion' | 'Published' | 'Closed';

export interface EnquiryRecord {
  id: string;
  created_at: string;
  client_name: string;
  email: string;
  phone: string;
  city: string;
  country: string;
  contact_method: string;
  book_title: string;
  author_name: string;
  genre: string;
  word_count: number;
  language: string;
  manuscript_status: string;
  copies_required: string;
  publishing_type: string;
  services_required: string[];
  book_description: string;
  status: EnquiryStatus;
  admin_notes?: string;
  manuscript_file_name?: string;
  manuscript_file_url?: string;
}

export interface EmailLogRecord {
  id: string;
  enquiry_id: string;
  sent_at: string;
  recipient: string;
  subject: string;
  status: 'SENT_MOCK' | 'SENT_RESEND' | 'SENT_SMTP' | 'FAILED';
  preview_html?: string;
  error?: string;
}

const DATA_DIR = path.resolve(process.cwd(), 'data');
const DB_FILE = path.join(DATA_DIR, 'enquiries.json');
const OUTBOX_FILE = path.join(DATA_DIR, 'email_outbox.json');

function ensureDirectoryExistence(filePath: string) {
  const dirname = path.dirname(filePath);
  if (!fs.existsSync(dirname)) {
    fs.mkdirSync(dirname, { recursive: true });
  }
}

class PublishingDatabase {
  private memoryEnquiries: Map<string, EnquiryRecord> = new Map();
  private memoryOutbox: EmailLogRecord[] = [];
  private initialized = false;

  constructor() {
    this.init();
  }

  private init() {
    if (this.initialized) return;
    ensureDirectoryExistence(DB_FILE);

    if (fs.existsSync(DB_FILE)) {
      try {
        const raw = fs.readFileSync(DB_FILE, 'utf-8');
        const list: EnquiryRecord[] = JSON.parse(raw);
        list.forEach((item) => this.memoryEnquiries.set(item.id, item));
      } catch (err) {
        console.error('Error reading database file, initializing fresh:', err);
      }
    } else {
      // Seed with initial realistic exemplary publishing enquiries for showcase
      this.seedInitialData();
    }

    if (fs.existsSync(OUTBOX_FILE)) {
      try {
        const raw = fs.readFileSync(OUTBOX_FILE, 'utf-8');
        this.memoryOutbox = JSON.parse(raw);
      } catch {
        this.memoryOutbox = [];
      }
    }

    this.initialized = true;
  }

  private persist() {
    try {
      ensureDirectoryExistence(DB_FILE);
      const list = Array.from(this.memoryEnquiries.values());
      const tempFile = `${DB_FILE}.tmp.${Date.now()}`;
      fs.writeFileSync(tempFile, JSON.stringify(list, null, 2), 'utf-8');
      fs.renameSync(tempFile, DB_FILE);
    } catch (err) {
      console.error('Error persisting database:', err);
    }
  }

  private persistOutbox() {
    try {
      ensureDirectoryExistence(OUTBOX_FILE);
      const tempFile = `${OUTBOX_FILE}.tmp.${Date.now()}`;
      fs.writeFileSync(tempFile, JSON.stringify(this.memoryOutbox, null, 2), 'utf-8');
      fs.renameSync(tempFile, OUTBOX_FILE);
    } catch (err) {
      console.error('Error persisting outbox:', err);
    }
  }

  private seedInitialData() {
    const samples: EnquiryRecord[] = [
      {
        id: 'ENQ-' + crypto.randomBytes(3).toString('hex').toUpperCase(),
        created_at: new Date(Date.now() - 1000 * 60 * 60 * 26).toISOString(),
        client_name: 'Eleanor Vance',
        email: 'e.vance@hillhouse-literary.org',
        phone: '+1 (617) 555-0192',
        city: 'Boston',
        country: 'United States',
        contact_method: 'Email',
        book_title: 'Echoes of the Solitary Watch',
        author_name: 'Eleanor M. Vance',
        genre: 'Literary Fiction',
        word_count: 88500,
        language: 'English',
        manuscript_status: 'Complete Manuscript',
        copies_required: '1,500 Hardcover Editions',
        publishing_type: 'Print + Digital Simultaneous Release',
        services_required: ['Editing & Proofreading', 'Cover Art & Jacket Design', 'Fine Printing & Production', 'Global Distribution'],
        book_description: 'A multi-generational novel exploring memory, architectural decay, and inheritance along the rugged coast of Maine. The manuscript was developed over four years with mentorship from the New England Writers Guild.',
        status: 'In Discussion',
        admin_notes: 'Initial editorial review highly positive. Pacing in Part II is exquisite. Scheduled zoom consultation for Tuesday.',
      },
      {
        id: 'ENQ-' + crypto.randomBytes(3).toString('hex').toUpperCase(),
        created_at: new Date(Date.now() - 1000 * 60 * 60 * 12).toISOString(),
        client_name: 'Dr. Arthur Sterling',
        email: 'sterling.arthur@oxford-fellows.co.uk',
        phone: '+44 20 7946 0918',
        city: 'Oxford',
        country: 'United Kingdom',
        contact_method: 'Email',
        book_title: 'The Cartography of Silent Thought',
        author_name: 'Arthur Sterling, Ph.D.',
        genre: 'Philosophy & Academic',
        word_count: 104000,
        language: 'English',
        manuscript_status: 'Complete Manuscript',
        copies_required: '2,000 Copies (Dual Format)',
        publishing_type: 'Print + Digital Simultaneous Release',
        services_required: ['Manuscript Evaluation', 'Interior Typography & Book Design', 'ISBN & Publishing Rights Support', 'Global Distribution'],
        book_description: 'A rigorous philosophical examination of internal dialogue, contemplative traditions in early European thought, and modern cognitive philosophy.',
        status: 'New',
      },
      {
        id: 'ENQ-' + crypto.randomBytes(3).toString('hex').toUpperCase(),
        created_at: new Date(Date.now() - 1000 * 60 * 60 * 74).toISOString(),
        client_name: 'Maya Chen',
        email: 'maya.chen.author@gmail.com',
        phone: '+1 (415) 890-3412',
        city: 'San Francisco',
        country: 'United States',
        contact_method: 'Phone',
        book_title: 'Silk and Silicon',
        author_name: 'Maya Chen',
        genre: 'Biography & Memoir',
        word_count: 72000,
        language: 'English',
        manuscript_status: 'First Draft Complete',
        copies_required: '500 Limited Run',
        publishing_type: 'Collector\'s / Limited Fine Binding',
        services_required: ['Editing & Proofreading', 'Cover Art & Jacket Design', 'Fine Printing & Production'],
        book_description: 'A personal memoir exploring three generations of women weaving silk textiles in Suzhou and writing firmware in the nascent years of Silicon Valley.',
        status: 'Contacted',
        admin_notes: 'Sent preliminary proposal guidelines and pricing schedule for limited letterpress binding.',
      }
    ];

    samples.forEach((sample) => this.memoryEnquiries.set(sample.id, sample));
    this.persist();
  }

  // Public CRUD operations
  public createEnquiry(data: Omit<EnquiryRecord, 'id' | 'created_at' | 'status'>): EnquiryRecord {
    const id = 'ENQ-' + crypto.randomBytes(3).toString('hex').toUpperCase();
    const created_at = new Date().toISOString();
    const record: EnquiryRecord = {
      ...data,
      id,
      created_at,
      status: 'New',
    };

    this.memoryEnquiries.set(id, record);
    this.persist();
    return record;
  }

  public getEnquiry(id: string): EnquiryRecord | undefined {
    return this.memoryEnquiries.get(id);
  }

  public listEnquiries(filter?: {
    search?: string;
    genre?: string;
    status?: string;
    startDate?: string;
    endDate?: string;
  }): EnquiryRecord[] {
    let list = Array.from(this.memoryEnquiries.values());

    if (filter?.search) {
      const q = filter.search.toLowerCase().trim();
      list = list.filter(
        (item) =>
          item.client_name.toLowerCase().includes(q) ||
          item.book_title.toLowerCase().includes(q) ||
          item.author_name.toLowerCase().includes(q) ||
          item.email.toLowerCase().includes(q) ||
          item.id.toLowerCase().includes(q)
      );
    }

    if (filter?.genre && filter.genre !== 'all') {
      list = list.filter((item) => item.genre.toLowerCase() === filter.genre?.toLowerCase());
    }

    if (filter?.status && filter.status !== 'all') {
      list = list.filter((item) => item.status === filter.status);
    }

    if (filter?.startDate) {
      const start = new Date(filter.startDate).getTime();
      list = list.filter((item) => new Date(item.created_at).getTime() >= start);
    }

    if (filter?.endDate) {
      const end = new Date(filter.endDate).getTime();
      list = list.filter((item) => new Date(item.created_at).getTime() <= end);
    }

    // Sort descending by date (newest first)
    return list.sort((a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime());
  }

  public updateStatus(id: string, status: EnquiryStatus, notes?: string): EnquiryRecord | null {
    const existing = this.memoryEnquiries.get(id);
    if (!existing) return null;

    existing.status = status;
    if (notes !== undefined) {
      existing.admin_notes = notes;
    }

    this.memoryEnquiries.set(id, existing);
    this.persist();
    return existing;
  }

  public getStats() {
    const all = Array.from(this.memoryEnquiries.values());
    return {
      total: all.length,
      new: all.filter((i) => i.status === 'New').length,
      contacted: all.filter((i) => i.status === 'Contacted').length,
      inDiscussion: all.filter((i) => i.status === 'In Discussion').length,
      published: all.filter((i) => i.status === 'Published').length,
      closed: all.filter((i) => i.status === 'Closed').length,
      totalWordsEstimated: all.reduce((sum, item) => sum + (Number(item.word_count) || 0), 0),
    };
  }

  public recordEmail(log: Omit<EmailLogRecord, 'id' | 'sent_at'>): EmailLogRecord {
    const record: EmailLogRecord = {
      ...log,
      id: 'EML-' + crypto.randomBytes(3).toString('hex').toUpperCase(),
      sent_at: new Date().toISOString(),
    };
    this.memoryOutbox.unshift(record);
    if (this.memoryOutbox.length > 200) {
      this.memoryOutbox = this.memoryOutbox.slice(0, 200);
    }
    this.persistOutbox();
    return record;
  }

  public getOutbox(): EmailLogRecord[] {
    return this.memoryOutbox;
  }
}

export const db = new PublishingDatabase();
