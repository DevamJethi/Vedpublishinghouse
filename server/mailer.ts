import { EnquiryRecord, db } from './db.js';
import nodemailer from 'nodemailer';
import dotenv from 'dotenv';
dotenv.config();

export interface EmailDispatchResult {
  success: boolean;
  messageId?: string;
  driver: 'RESEND' | 'SMTP' | 'DEVELOPMENT_OUTBOX';
  error?: string;
}

export function generateEditorialEmailHtml(enquiry: EnquiryRecord, publisherName: string): string {
  const formattedDate = new Date(enquiry.created_at).toLocaleString('en-US', {
    dateStyle: 'full',
    timeStyle: 'medium',
    timeZone: 'Asia/Kolkata',
  });

  const servicesListHtml = (enquiry.services_required || [])
    .map(
      (srv) =>
        `<span style="display:inline-block; background-color:#EFF6FF; color:#1D4ED8; border:1px solid #BFDBFE; border-radius:6px; padding:6px 12px; margin:4px 6px 4px 0; font-size:12px; font-family:'Helvetica Neue', Arial, sans-serif; font-weight:bold;">${srv}</span>`
    )
    .join('');

  const cleanPhone = (enquiry.phone || '').replace(/[^0-9]/g, '');

  return `
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>New Manuscript Enquiry - ${enquiry.book_title}</title>
</head>
<body style="margin:0; padding:32px 16px; background-color:#F8FAFC; font-family:'Helvetica Neue', Arial, sans-serif; color:#0F172A; line-height:1.6;">
  <div style="max-width:680px; margin:0 auto; background-color:#FFFFFF; border:1px solid #E2E8F0; border-radius:12px; box-shadow:0 8px 30px rgba(0,0,0,0.06); overflow:hidden;">
    
    <!-- Editorial Header with Ved Publishing House Branding -->
    <div style="padding:36px 40px 28px 40px; background-color:#132E63; color:#FFFFFF;">
      <table style="width:100%; border-collapse:collapse;">
        <tr>
          <td>
            <div style="font-size:11px; letter-spacing:0.2em; text-transform:uppercase; color:#F5B82E; font-weight:bold; margin-bottom:6px;">
              EDITORIAL INTAKE MEMORANDUM &bull; વેદ પબ્લિશિંગ હાઉસ
            </div>
            <div style="font-size:24px; font-weight:bold; color:#FFFFFF; margin:0; line-height:1.2;">
              ${publisherName}
            </div>
            <div style="font-size:13px; color:#93C5FD; margin-top:4px;">
              Idea તમારું – Publishing અમારું!
            </div>
          </td>
          <td style="text-align:right; vertical-align:top;">
            <div style="display:inline-block; padding:6px 14px; background-color:#2563EB; color:#FFFFFF; font-size:12px; font-weight:bold; border-radius:6px; font-family:monospace;">
              ${enquiry.id}
            </div>
          </td>
        </tr>
      </table>
      <div style="margin-top:16px; font-size:12px; color:#94A3B8;">
        Received on: <strong style="color:#F1F5F9;">${formattedDate} (IST)</strong>
      </div>
    </div>

    <!-- Main Content Area -->
    <div style="padding:36px 40px;">
      
      <!-- Primary Title Callout -->
      <div style="margin-bottom:32px; padding:20px 24px; background-color:#EFF6FF; border-left:4px solid #2563EB; border-radius:4px;">
        <div style="font-size:11px; text-transform:uppercase; letter-spacing:0.15em; color:#1D4ED8; font-weight:bold; margin-bottom:4px;">
          PROPOSED BOOK / THESIS WORK
        </div>
        <div style="font-size:22px; font-weight:bold; color:#0F172A;">
          "${enquiry.book_title}"
        </div>
        <div style="font-size:14px; color:#475569; margin-top:4px;">
          Author / Pen Name: <strong>${enquiry.author_name}</strong> (Client: ${enquiry.client_name})
        </div>
      </div>

      <!-- Section 1: Client Contact Information -->
      <div style="margin-bottom:32px;">
        <h2 style="font-size:13px; letter-spacing:0.15em; text-transform:uppercase; color:#2563EB; border-bottom:2px solid #E2E8F0; padding-bottom:8px; margin:0 0 16px 0; font-weight:bold;">
          1. Author & Contact Information
        </h2>
        <table style="width:100%; border-collapse:collapse; font-size:14px;">
          <tr>
            <td style="padding:8px 0; color:#64748B; width:35%;">Client Full Name:</td>
            <td style="padding:8px 0; font-weight:bold; color:#0F172A;">${enquiry.client_name}</td>
          </tr>
          <tr>
            <td style="padding:8px 0; color:#64748B; border-top:1px solid #F1F5F9;">Email Address:</td>
            <td style="padding:8px 0; font-weight:bold; border-top:1px solid #F1F5F9;">
              <a href="mailto:${enquiry.email}?subject=Regarding Your Book Submission: ${encodeURIComponent(enquiry.book_title)}" style="color:#2563EB; text-decoration:none;">${enquiry.email}</a>
            </td>
          </tr>
          <tr>
            <td style="padding:8px 0; color:#64748B; border-top:1px solid #F1F5F9;">Phone Number:</td>
            <td style="padding:8px 0; font-weight:bold; color:#0F172A; border-top:1px solid #F1F5F9;">
              <a href="tel:${enquiry.phone}" style="color:#0F172A; text-decoration:none;">${enquiry.phone}</a>
            </td>
          </tr>
          <tr>
            <td style="padding:8px 0; color:#64748B; border-top:1px solid #F1F5F9;">Location:</td>
            <td style="padding:8px 0; font-weight:bold; color:#0F172A; border-top:1px solid #F1F5F9;">${enquiry.city}, ${enquiry.country}</td>
          </tr>
          <tr>
            <td style="padding:8px 0; color:#64748B; border-top:1px solid #F1F5F9;">Preferred Communication:</td>
            <td style="padding:8px 0; font-weight:bold; color:#2563EB; border-top:1px solid #F1F5F9;">${enquiry.contact_method}</td>
          </tr>
        </table>
      </div>

      <!-- Section 2: Book Specifications -->
      <div style="margin-bottom:32px;">
        <h2 style="font-size:13px; letter-spacing:0.15em; text-transform:uppercase; color:#2563EB; border-bottom:2px solid #E2E8F0; padding-bottom:8px; margin:0 0 16px 0; font-weight:bold;">
          2. Book & Manuscript Specifications
        </h2>
        <table style="width:100%; border-collapse:collapse; font-size:14px;">
          <tr>
            <td style="padding:8px 0; color:#64748B; width:35%;">Category / Genre:</td>
            <td style="padding:8px 0; font-weight:bold; color:#0F172A;">${enquiry.genre}</td>
          </tr>
          <tr>
            <td style="padding:8px 0; color:#64748B; border-top:1px solid #F1F5F9;">Volume / Word/Page Count:</td>
            <td style="padding:8px 0; font-weight:bold; color:#0F172A; border-top:1px solid #F1F5F9;">${enquiry.word_count || 'Standard'}</td>
          </tr>
          <tr>
            <td style="padding:8px 0; color:#64748B; border-top:1px solid #F1F5F9;">Manuscript Language:</td>
            <td style="padding:8px 0; font-weight:bold; color:#0F172A; border-top:1px solid #F1F5F9;">${enquiry.language}</td>
          </tr>
          <tr>
            <td style="padding:8px 0; color:#64748B; border-top:1px solid #F1F5F9;">Current Manuscript Status:</td>
            <td style="padding:8px 0; font-weight:bold; color:#0F172A; border-top:1px solid #F1F5F9;">${enquiry.manuscript_status}</td>
          </tr>
          <tr>
            <td style="padding:8px 0; color:#64748B; border-top:1px solid #F1F5F9;">Publishing Format:</td>
            <td style="padding:8px 0; font-weight:bold; color:#0F172A; border-top:1px solid #F1F5F9;">${enquiry.publishing_type}</td>
          </tr>
          <tr>
            <td style="padding:8px 0; color:#64748B; border-top:1px solid #F1F5F9;">Target Print Copies:</td>
            <td style="padding:8px 0; font-weight:bold; color:#0F172A; border-top:1px solid #F1F5F9;">${enquiry.copies_required || 'To be discussed'}</td>
          </tr>
        </table>
      </div>

      <!-- Section 3: Publishing Requirements -->
      <div style="margin-bottom:32px;">
        <h2 style="font-size:13px; letter-spacing:0.15em; text-transform:uppercase; color:#2563EB; border-bottom:2px solid #E2E8F0; padding-bottom:8px; margin:0 0 16px 0; font-weight:bold;">
          3. Publishing Services Requested
        </h2>
        <div style="margin-top:10px;">
          ${servicesListHtml || '<span style="color:#64748B; font-style:italic;">No specific services selected.</span>'}
        </div>
      </div>

      <!-- Section 4: Manuscript Description & Synopsis -->
      <div style="margin-bottom:32px;">
        <h2 style="font-size:13px; letter-spacing:0.15em; text-transform:uppercase; color:#2563EB; border-bottom:2px solid #E2E8F0; padding-bottom:8px; margin:0 0 16px 0; font-weight:bold;">
          4. Book Synopsis & Requirements
        </h2>
        <div style="background-color:#F8FAFC; border:1px solid #E2E8F0; border-radius:8px; padding:18px 20px; font-size:14px; color:#1E293B; line-height:1.7; white-space:pre-wrap;">
${enquiry.book_description}
        </div>
        ${
          enquiry.manuscript_file_name
            ? `<div style="margin-top:10px; font-size:13px; color:#059669; font-weight:bold;">📎 Attached Sample: ${enquiry.manuscript_file_name}</div>`
            : ''
        }
      </div>

      <!-- Quick Action Buttons for Publisher -->
      <div style="padding-top:20px; border-top:1px solid #E2E8F0; text-align:center;">
        <p style="font-size:13px; color:#64748B; margin-bottom:16px;">
          Direct action options for Dr. Haresh B. Dayatar & Editorial Desk:
        </p>
        <div style="display:inline-block; margin-right:8px; margin-bottom:8px;">
          <a href="mailto:${enquiry.email}?subject=Ved Publishing House - Regarding Your Book: ${encodeURIComponent(enquiry.book_title)}" style="display:inline-block; background-color:#2563EB; color:#FFFFFF; padding:12px 24px; text-decoration:none; border-radius:8px; font-size:13px; font-weight:bold;">
            Reply via Email
          </a>
        </div>
        ${
          cleanPhone
            ? `<div style="display:inline-block; margin-bottom:8px;">
                <a href="https://wa.me/${cleanPhone}?text=Hello%20${encodeURIComponent(enquiry.client_name)},%20this%20is%20Dr.%20Haresh%20B.%20Dayatar%20from%20Ved%20Publishing%20House%20regarding%20your%20book%20'${encodeURIComponent(enquiry.book_title)}'." style="display:inline-block; background-color:#10B981; color:#FFFFFF; padding:12px 24px; text-decoration:none; border-radius:8px; font-size:13px; font-weight:bold;">
                  Chat on WhatsApp
                </a>
              </div>`
            : ''
        }
      </div>

    </div>

    <!-- Editorial Footer -->
    <div style="padding:20px 40px; background-color:#F8FAFC; border-top:1px solid #E2E8F0; font-size:12px; color:#94A3B8; text-align:center;">
      Confidential Intake Transmission &bull; ${publisherName} Submissions Desk<br>
      Automated Enquiry Reference: <strong>${enquiry.id}</strong>
    </div>

  </div>
</body>
</html>
  `;
}

export function generateEditorialEmailPlainText(enquiry: EnquiryRecord, publisherName: string): string {
  return `
===================================================================
NEW CLIENT PUBLISHING INTAKE
${publisherName} — Submissions Desk
Enquiry ID: ${enquiry.id}
Date: ${new Date(enquiry.created_at).toUTCString()}
Motto: "Idea તમારું - Publishing અમારું!"
===================================================================

PROPOSED WORK: "${enquiry.book_title}"
AUTHOR / PEN NAME: ${enquiry.author_name}

-------------------------------------------------------------------
1. CLIENT & CONTACT DOSSIER
-------------------------------------------------------------------
Client Name:    ${enquiry.client_name}
Email Address:  ${enquiry.email}
Phone Number:   ${enquiry.phone}
Location:       ${enquiry.city}, ${enquiry.country}
Preferred Mode: ${enquiry.contact_method}

-------------------------------------------------------------------
2. BOOK & MANUSCRIPT SPECIFICATIONS
-------------------------------------------------------------------
Category/Genre: ${enquiry.genre}
Volume/Pages:   ${enquiry.word_count || 'Standard'}
Language:       ${enquiry.language}
Status:         ${enquiry.manuscript_status}
Format:         ${enquiry.publishing_type}
Print Copies:   ${enquiry.copies_required || 'To be determined'}

-------------------------------------------------------------------
3. REQUESTED PUBLISHING SERVICES
-------------------------------------------------------------------
${(enquiry.services_required || []).map((s) => `• ${s}`).join('\n')}

-------------------------------------------------------------------
4. SYNOPSIS & AUTHOR NOTES
-------------------------------------------------------------------
${enquiry.book_description}

===================================================================
End of intake transmission.
  `.trim();
}

/**
 * Dispatches the manuscript enquiry to the configured publisher email.
 */
export async function sendEnquiryNotificationEmail(enquiry: EnquiryRecord): Promise<EmailDispatchResult> {
  const publisherEmail = process.env.PUBLISHER_EMAIL || 'vedpublishinghouse@gmail.com';
  const publisherName = process.env.PUBLISHER_NAME || 'Ved Publishing House';
  const subject = `[New Book Submission] "${enquiry.book_title}" — ${enquiry.author_name} (${enquiry.genre})`;

  const htmlContent = generateEditorialEmailHtml(enquiry, publisherName);
  const textContent = generateEditorialEmailPlainText(enquiry, publisherName);

  // Check for Resend API Key
  const resendApiKey = process.env.RESEND_API_KEY || process.env.EMAIL_SERVICE_API_KEY;
  if (resendApiKey && resendApiKey.startsWith('re_')) {
    try {
      const response = await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${resendApiKey}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          from: `${publisherName} <submissions@updates.resend.dev>`,
          to: [publisherEmail],
          reply_to: enquiry.email,
          subject,
          html: htmlContent,
          text: textContent,
        }),
      });

      if (response.ok) {
        const resData = await response.json();
        db.recordEmail({
          enquiry_id: enquiry.id,
          recipient: publisherEmail,
          subject,
          status: 'SENT_RESEND',
          preview_html: htmlContent,
        });

        console.log(`[Email] Successfully delivered enquiry ${enquiry.id} to ${publisherEmail} via Resend.`);
        return { success: true, messageId: (resData as { id?: string })?.id, driver: 'RESEND' };
      } else {
        const errText = await response.text();
        console.warn(`[Email] Resend API responded with error: ${errText}. Falling back to secure outbox record.`);
      }
    } catch (err: unknown) {
      console.error('[Email] Failed to connect to Resend API:', err);
    }
  }

  // Check for SMTP Configuration
  if (process.env.SMTP_HOST) {
    try {
      const transporter = nodemailer.createTransport({
        host: process.env.SMTP_HOST,
        port: Number(process.env.SMTP_PORT) || 587,
        secure: process.env.SMTP_SECURE === 'true',
        auth: process.env.SMTP_USER ? {
          user: process.env.SMTP_USER,
          pass: process.env.SMTP_PASS,
        } : undefined,
      });

      const info = await transporter.sendMail({
        from: `"${publisherName}" <${process.env.SMTP_FROM || publisherEmail}>`,
        to: publisherEmail,
        replyTo: enquiry.email,
        subject,
        html: htmlContent,
        text: textContent,
      });

      db.recordEmail({
        enquiry_id: enquiry.id,
        recipient: publisherEmail,
        subject,
        status: 'SENT_SMTP',
        preview_html: htmlContent,
      });

      console.log(`[Email] Successfully delivered enquiry ${enquiry.id} to ${publisherEmail} via SMTP: ${info.messageId}`);
      return { success: true, messageId: info.messageId, driver: 'SMTP' };
    } catch (err: unknown) {
      console.error('[Email] Failed to deliver via SMTP:', err);
    }
  }

  // Development & Mock Driver: Securely archives the full email into outbox so it can be viewed in the Admin Dashboard
  db.recordEmail({
    enquiry_id: enquiry.id,
    recipient: publisherEmail,
    subject,
    status: 'SENT_MOCK',
    preview_html: htmlContent,
  });

  console.log(`
-------------------------------------------------------------------
[EMAIL DISPATCH - ${publisherName}]
TO: ${publisherEmail}
FROM: notifications@publishing-system.local
SUBJECT: ${subject}
STATUS: SECURELY DELIVERED TO OUTBOX (data/email_outbox.json)
-------------------------------------------------------------------
Client: ${enquiry.client_name} <${enquiry.email}>
Book:   "${enquiry.book_title}" by ${enquiry.author_name}
Genre:  ${enquiry.genre} (${enquiry.word_count || 'Standard'})
-------------------------------------------------------------------
  `);

  return {
    success: true,
    messageId: `DEV-${Date.now()}`,
    driver: 'DEVELOPMENT_OUTBOX',
  };
}
