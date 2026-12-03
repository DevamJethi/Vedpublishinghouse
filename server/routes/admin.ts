import { Router, Request, Response, NextFunction } from 'express';
import { db, EnquiryStatus } from '../db.js';
import crypto from 'crypto';
import dotenv from 'dotenv';

dotenv.config();

export const adminRouter = Router();

// In-memory session store for authenticated tokens
const activeSessions = new Set<string>();

const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD || 'Publish2025!';

// Middleware to protect admin routes
export function requireAdminAuth(
  req: Request,
  res: Response,
  next: NextFunction
): void {
  const authHeader = req.headers.authorization;

  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    res.status(401).json({
      success: false,
      message: 'Authentication required to access publisher records.',
    });
    return;
  }

  const token = authHeader.split(' ')[1];

  if (!activeSessions.has(token)) {
    res.status(401).json({
      success: false,
      message: 'Session expired or invalid. Please log in again.',
    });
    return;
  }

  next();
}

// Admin login endpoint
adminRouter.post('/login', (req: Request, res: Response): void => {
  const { password } = req.body;

  if (!password || password !== ADMIN_PASSWORD) {
    res.status(401).json({
      success: false,
      message: 'Invalid administrative password.',
    });
    return;
  }

  const token =
    'ath_' + crypto.randomBytes(24).toString('hex');

  activeSessions.add(token);

  res.json({
    success: true,
    token,
    message: 'Welcome to the Editorial Submissions Desk.',
  });
});

// Admin logout endpoint
adminRouter.post('/logout', (req: Request, res: Response): void => {
  const authHeader = req.headers.authorization;

  if (authHeader && authHeader.startsWith('Bearer ')) {
    const token = authHeader.split(' ')[1];
    activeSessions.delete(token);
  }

  res.json({
    success: true,
    message: 'Logged out successfully.',
  });
});

// Verify session token
adminRouter.get(
  '/verify',
  (req: Request, res: Response): void => {
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      res.json({ authenticated: false });
      return;
    }

    const token = authHeader.split(' ')[1];

    res.json({
      authenticated: activeSessions.has(token),
    });
  }
);

// Protected: Get dashboard stats
adminRouter.get(
  '/stats',
  requireAdminAuth,
  async (_req: Request, res: Response): Promise<void> => {
    try {
      const stats = await db.getStats();

      res.json({
        success: true,
        stats,
      });
    } catch (error) {
      console.error('Dashboard stats error:', error);

      res.status(500).json({
        success: false,
        message: 'Failed to load dashboard statistics.',
      });
    }
  }
);

// Protected: List enquiries with search and filtering
adminRouter.get(
  '/enquiries',
  requireAdminAuth,
  async (req: Request, res: Response): Promise<void> => {
    try {
      const { search, genre, status, startDate, endDate } = req.query;

      const results = await db.listEnquiries({
        search:
          typeof search === 'string'
            ? search
            : undefined,

        genre:
          typeof genre === 'string'
            ? genre
            : undefined,

        status:
          typeof status === 'string'
            ? status
            : undefined,

        startDate:
          typeof startDate === 'string'
            ? startDate
            : undefined,

        endDate:
          typeof endDate === 'string'
            ? endDate
            : undefined,
      });

      res.json({
        success: true,
        count: results.length,
        enquiries: results,
      });
    } catch (error) {
      console.error('List enquiries error:', error);

      res.status(500).json({
        success: false,
        message: 'Failed to load enquiries.',
      });
    }
  }
);

// Protected: Get single enquiry details
adminRouter.get(
  '/enquiries/:id',
  requireAdminAuth,
  async (req: Request, res: Response): Promise<void> => {
    try {
      const enquiry = await db.getEnquiry(req.params.id);

      if (!enquiry) {
        res.status(404).json({
          success: false,
          message: 'Enquiry not found.',
        });
        return;
      }

      res.json({
        success: true,
        enquiry,
      });
    } catch (error) {
      console.error('Get enquiry error:', error);

      res.status(500).json({
        success: false,
        message: 'Failed to load enquiry.',
      });
    }
  }
);

// Protected: Update enquiry status and notes
adminRouter.patch(
  '/enquiries/:id/status',
  requireAdminAuth,
  async (req: Request, res: Response): Promise<void> => {
    try {
      const { status, admin_notes } = req.body;

      const validStatuses: EnquiryStatus[] = [
        'New',
        'Contacted',
        'In Discussion',
        'Published',
        'Closed',
      ];

      if (!validStatuses.includes(status)) {
        res.status(400).json({
          success: false,
          message: `Invalid status. Must be one of: ${validStatuses.join(', ')}`,
        });
        return;
      }

      const updated = await db.updateStatus(
        req.params.id,
        status,
        admin_notes
      );

      if (!updated) {
        res.status(404).json({
          success: false,
          message: 'Enquiry record not found.',
        });
        return;
      }

      res.json({
        success: true,
        message: `Status updated to "${status}".`,
        enquiry: updated,
      });
    } catch (error) {
      console.error('Update enquiry error:', error);

      res.status(500).json({
        success: false,
        message: 'Failed to update enquiry.',
      });
    }
  }
);

// Protected: View email outbox
adminRouter.get(
  '/outbox',
  requireAdminAuth,
  (_req: Request, res: Response): void => {
    res.json({
      success: true,
      outbox: db.getOutbox(),
    });
  }
);