import fs from 'fs';
import path from 'path';
import crypto from 'crypto';
import { supabase } from './supabase.js';

export type EnquiryStatus =
  | 'New'
  | 'Contacted'
  | 'In Discussion'
  | 'Published'
  | 'Closed';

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

/*
 * Email outbox is still kept locally for development/testing.
 * Enquiries themselves are now stored in Supabase.
 */

const DATA_DIR = path.resolve(process.cwd(), 'data');
const OUTBOX_FILE = path.join(DATA_DIR, 'email_outbox.json');

function ensureDirectoryExistence(filePath: string) {
  const dirname = path.dirname(filePath);

  if (!fs.existsSync(dirname)) {
    fs.mkdirSync(dirname, { recursive: true });
  }
}

class PublishingDatabase {
  private memoryOutbox: EmailLogRecord[] = [];

  constructor() {
    this.initOutbox();
  }

  private initOutbox() {
    ensureDirectoryExistence(OUTBOX_FILE);

    if (fs.existsSync(OUTBOX_FILE)) {
      try {
        const raw = fs.readFileSync(OUTBOX_FILE, 'utf-8');
        this.memoryOutbox = JSON.parse(raw);
      } catch {
        this.memoryOutbox = [];
      }
    }
  }

  private persistOutbox() {
    try {
      ensureDirectoryExistence(OUTBOX_FILE);

      const tempFile = `${OUTBOX_FILE}.tmp.${Date.now()}`;

      fs.writeFileSync(
        tempFile,
        JSON.stringify(this.memoryOutbox, null, 2),
        'utf-8'
      );

      fs.renameSync(tempFile, OUTBOX_FILE);
    } catch (err) {
      console.error('Error persisting email outbox:', err);
    }
  }

  /*
   * Create enquiry in Supabase
   */
  public async createEnquiry(
    data: Omit<EnquiryRecord, 'id' | 'created_at' | 'status'>
  ): Promise<EnquiryRecord> {
    const id =
      'ENQ-' + crypto.randomBytes(3).toString('hex').toUpperCase();

    const record = {
      ...data,
      id,
      created_at: new Date().toISOString(),
      status: 'New' as EnquiryStatus,
    };

    const { data: inserted, error } = await supabase
      .from('enquiries')
      .insert(record)
      .select()
      .single();

    if (error) {
      console.error('Supabase createEnquiry error:', error);
      throw new Error(`Failed to save enquiry: ${error.message}`);
    }

    return inserted as EnquiryRecord;
  }

  /*
   * Get one enquiry
   */
  public async getEnquiry(
    id: string
  ): Promise<EnquiryRecord | undefined> {
    const { data, error } = await supabase
      .from('enquiries')
      .select('*')
      .eq('id', id)
      .maybeSingle();

    if (error) {
      console.error('Supabase getEnquiry error:', error);
      throw new Error(`Failed to retrieve enquiry: ${error.message}`);
    }

    return data as EnquiryRecord | undefined;
  }

  /*
   * List enquiries with search and filters
   */
  public async listEnquiries(filter?: {
    search?: string;
    genre?: string;
    status?: string;
    startDate?: string;
    endDate?: string;
  }): Promise<EnquiryRecord[]> {
    let query = supabase
      .from('enquiries')
      .select('*')
      .order('created_at', { ascending: false });

    if (filter?.search) {
      const q = filter.search.trim();

      if (q) {
        query = query.or(
          `client_name.ilike.%${q}%,book_title.ilike.%${q}%,author_name.ilike.%${q}%,email.ilike.%${q}%,id.ilike.%${q}%`
        );
      }
    }

    if (filter?.genre && filter.genre !== 'all') {
      query = query.ilike('genre', filter.genre);
    }

    if (filter?.status && filter.status !== 'all') {
      query = query.eq('status', filter.status);
    }

    if (filter?.startDate) {
      query = query.gte('created_at', filter.startDate);
    }

    if (filter?.endDate) {
      query = query.lte('created_at', filter.endDate);
    }

    const { data, error } = await query;

    if (error) {
      console.error('Supabase listEnquiries error:', error);
      throw new Error(`Failed to list enquiries: ${error.message}`);
    }

    return (data || []) as EnquiryRecord[];
  }

  /*
   * Update enquiry status and admin notes
   */
  public async updateStatus(
    id: string,
    status: EnquiryStatus,
    notes?: string
  ): Promise<EnquiryRecord | null> {
    const updateData: {
      status: EnquiryStatus;
      admin_notes?: string;
    } = {
      status,
    };

    if (notes !== undefined) {
      updateData.admin_notes = notes;
    }

    const { data, error } = await supabase
      .from('enquiries')
      .update(updateData)
      .eq('id', id)
      .select()
      .maybeSingle();

    if (error) {
      console.error('Supabase updateStatus error:', error);
      throw new Error(`Failed to update enquiry: ${error.message}`);
    }

    return data as EnquiryRecord | null;
  }

  /*
   * Dashboard statistics
   */
  public async getStats() {
    const { data, error } = await supabase
      .from('enquiries')
      .select('status, word_count');

    if (error) {
      console.error('Supabase getStats error:', error);
      throw new Error(`Failed to retrieve statistics: ${error.message}`);
    }

    const all = (data || []) as {
      status: EnquiryStatus;
      word_count: number | null;
    }[];

    return {
      total: all.length,
      new: all.filter((i) => i.status === 'New').length,
      contacted: all.filter((i) => i.status === 'Contacted').length,
      inDiscussion: all.filter(
        (i) => i.status === 'In Discussion'
      ).length,
      published: all.filter(
        (i) => i.status === 'Published'
      ).length,
      closed: all.filter((i) => i.status === 'Closed').length,
      totalWordsEstimated: all.reduce(
        (sum, item) => sum + (Number(item.word_count) || 0),
        0
      ),
    };
  }

  /*
   * Email logging
   * Kept local for now.
   */
  public recordEmail(
    log: Omit<EmailLogRecord, 'id' | 'sent_at'>
  ): EmailLogRecord {
    const record: EmailLogRecord = {
      ...log,
      id:
        'EML-' +
        crypto.randomBytes(3).toString('hex').toUpperCase(),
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