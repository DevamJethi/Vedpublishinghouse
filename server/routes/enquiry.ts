import { Router, Request, Response } from 'express';
import fs from 'fs';
import path from 'path';
import crypto from 'crypto';
import { db } from '../db.js';
import { sendEnquiryNotificationEmail } from '../mailer.js';
import { publisherConfig } from '../../publisher.config.js';

const UPLOADS_DIR = path.resolve(process.cwd(), 'data', 'uploads');
if (!fs.existsSync(UPLOADS_DIR)) {
  fs.mkdirSync(UPLOADS_DIR, { recursive: true });
}

export const enquiryRouter = Router();

// Public publisher metadata
enquiryRouter.get('/publisher-info', (_req: Request, res: Response) => {
  res.json({
    name: publisherConfig.name,
    shortName: publisherConfig.shortName,
    tagline: publisherConfig.tagline,
    description: publisherConfig.description,
    foundedYear: publisherConfig.foundedYear,
    contact: publisherConfig.contact,
    genres: publisherConfig.genres,
    manuscriptStatuses: publisherConfig.manuscriptStatuses,
    publishingTypes: publisherConfig.publishingTypes,
    services: publisherConfig.services,
    stats: publisherConfig.stats,
  });
});

// Submit a new book publishing enquiry
enquiryRouter.post('/enquiries', async (req: Request, res: Response): Promise<void> => {
  console.log('🔥 ENQUIRY ROUTE HIT');
  console.log('📦 REQUEST BODY:', req.body);
  try {
    const {
      client_name,
      email,
      phone,
      city,
      country,
      contact_method,
      book_title,
      author_name,
      genre,
      word_count,
      language,
      manuscript_status,
      copies_required,
      publishing_type,
      services_required,
      book_description,
      manuscript_file_name,
      manuscript_file_url,
    } = req.body;

    // Strict validation
    const errors: Record<string, string> = {};

    if (!client_name || typeof client_name !== 'string' || !client_name.trim()) {
      errors.client_name = 'Full name is required.';
    }

    if (!email || typeof email !== 'string' || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      errors.email = 'A valid email address is required.';
    }

    if (!phone || typeof phone !== 'string' || phone.trim().length < 5) {
      errors.phone = 'A valid telephone number is required.';
    }

    if (!city || typeof city !== 'string' || !city.trim()) {
      errors.city = 'City is required.';
    }

    if (!country || typeof country !== 'string' || !country.trim()) {
      errors.country = 'Country is required.';
    }

    if (!book_title || typeof book_title !== 'string' || !book_title.trim()) {
      errors.book_title = 'Book title is required.';
    }

    if (!author_name || typeof author_name !== 'string' || !author_name.trim()) {
      errors.author_name = 'Author or pen name is required.';
    }

    if (!genre || typeof genre !== 'string' || !genre.trim()) {
      errors.genre = 'Book genre is required.';
    }

    const parsedWordCount = Number(word_count);
    if (isNaN(parsedWordCount) || parsedWordCount < 500) {
      errors.word_count = 'Please provide an approximate word count (minimum 500 words).';
    }

    if (!language || typeof language !== 'string') {
      errors.language = 'Manuscript language is required.';
    }

    if (!manuscript_status || typeof manuscript_status !== 'string') {
      errors.manuscript_status = 'Current manuscript status is required.';
    }

    if (!publishing_type || typeof publishing_type !== 'string') {
      errors.publishing_type = 'Publishing type is required.';
    }

    if (!book_description || typeof book_description !== 'string' || book_description.trim().length < 20) {
      errors.book_description = 'Please provide a brief description of your book (at least 20 characters).';
    }

    if (!Array.isArray(services_required) || services_required.length === 0) {
      errors.services_required = 'Please select at least one publishing service.';
    }

    if (Object.keys(errors).length > 0) {
      res.status(400).json({
        success: false,
        message: 'Please fill in the form again, correct the highlighted fields, and submit again.',
        errors,
      });
      return;
    }

    
    // Persist to secure database
    const newEnquiry = await db.createEnquiry({
      client_name: client_name.trim(),
      email: email.trim().toLowerCase(),
      phone: phone.trim(),
      city: city.trim(),
      country: country.trim(),
      contact_method: contact_method || 'Email',
      book_title: book_title.trim(),
      author_name: author_name.trim(),
      genre: genre.trim(),
      word_count: parsedWordCount,
      language: language.trim(),
      manuscript_status: manuscript_status.trim(),
      copies_required: copies_required ? String(copies_required).trim() : 'To be determined',
      publishing_type: publishing_type.trim(),
      services_required: Array.isArray(services_required) ? services_required : [],
      book_description: book_description.trim(),
      manuscript_file_name: manuscript_file_name ? String(manuscript_file_name).trim() : undefined,
      manuscript_file_url: manuscript_file_url ? String(manuscript_file_url).trim() : undefined,
    });
console.log('✅ SUPABASE ENQUIRY CREATED:', newEnquiry); 
    // Send complete email dispatch to the configured publisher email
    const emailResult = await sendEnquiryNotificationEmail(newEnquiry);

    res.status(201).json({
      success: true,
      enquiryId: newEnquiry.id,
      message: 'Thank you for your enquiry. Our publishing team will review your details and contact you shortly.',
      submissionDate: newEnquiry.created_at,
      emailDispatched: emailResult.success,
      deliveryDriver: emailResult.driver,
    });
  } catch (err) {
    console.error('Error processing enquiry submission:', err);
    res.status(500).json({
      success: false,
      message: 'We could not submit your enquiry. Please fill in the form again and submit again, or contact the editorial desk directly.',
    });
  }
});

// Manuscript Sample Upload Endpoint
enquiryRouter.post('/upload', async (req: Request, res: Response): Promise<void> => {
  try {
    const { filename, fileData } = req.body;
    if (!filename || !fileData) {
      res.status(400).json({ success: false, message: 'Missing file payload.' });
      return;
    }

    // Clean filename and generate unique stored name
    const sanitizedFilename = path.basename(filename).replace(/[^a-zA-Z0-9._-]/g, '_');
    const uniquePrefix = crypto.randomBytes(6).toString('hex');
    const storedFilename = `${uniquePrefix}_${sanitizedFilename}`;
    const targetPath = path.join(UPLOADS_DIR, storedFilename);

    // Extract base64 payload
    const base64Data = fileData.includes(';base64,')
      ? fileData.split(';base64,').pop()
      : fileData;

    fs.writeFileSync(targetPath, Buffer.from(base64Data, 'base64'));

    res.json({
      success: true,
      fileName: filename,
      fileUrl: `/api/uploads/${storedFilename}`,
      message: 'File successfully uploaded for editorial review.',
    });
  } catch (err) {
    console.error('Error handling manuscript upload:', err);
    res.status(500).json({ success: false, message: 'Failed to process file upload.' });
  }
});

// Manuscript Download Endpoint
enquiryRouter.get('/uploads/:filename', (req: Request, res: Response): void => {
  const safeFilename = path.basename(req.params.filename);
  const filePath = path.join(UPLOADS_DIR, safeFilename);

  if (!fs.existsSync(filePath)) {
    res.status(404).send('Requested manuscript file was not found.');
    return;
  }

  res.download(filePath, safeFilename.split('_').slice(1).join('_') || safeFilename);
});
