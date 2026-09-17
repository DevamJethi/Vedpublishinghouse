import express from 'express';
import cors from 'cors';
import path from 'path';
import fs from 'fs';
import dotenv from 'dotenv';
import { enquiryRouter } from './routes/enquiry.js';
import { adminRouter } from './routes/admin.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3001;

// Middleware
app.use(cors({
  origin: true,
  credentials: true,
}));

app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));

// Health Check
app.get('/api/health', (_req, res) => {
  res.json({
    status: 'healthy',
    timestamp: new Date().toISOString(),
    publisher: process.env.PUBLISHER_NAME || 'Aethelgard & Holt Publishers',
    targetEmail: process.env.PUBLISHER_EMAIL || 'submissions@aethelgardpress.com',
  });
});

// API Routes
app.use('/api', enquiryRouter);
app.use('/api/admin', adminRouter);

// Serve static frontend assets if built
const clientDistPath = path.resolve(process.cwd(), 'dist');
if (fs.existsSync(clientDistPath)) {
  app.use(express.static(clientDistPath));
  app.get('*', (_req, res) => {
    res.sendFile(path.join(clientDistPath, 'index.html'));
  });
}

// Start Server
app.listen(PORT, () => {
  console.log(`
=====================================================================
  AETHELGARD & HOLT PUBLISHERS — EDITORIAL BACKEND SERVER
=====================================================================
  Listening on:         http://localhost:${PORT}
  Submissions Inbox:    ${process.env.PUBLISHER_EMAIL || 'submissions@aethelgardpress.com'}
  Admin Passcode:       Configured in .env (Default: Publish2025!)
  Email Mode:           ${process.env.RESEND_API_KEY ? 'Resend Live API' : 'Direct Outbox & Console Archive'}
=====================================================================
  `);
});
