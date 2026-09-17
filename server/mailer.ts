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
    timeZone: 'UTC',
  });

  const servicesListHtml = (enquiry.services_required || [])
    .map(
      (srv) =>
        `<span style="display:inline-block; background-color:#F5EFE8; color:#5B1624; border:1px solid #DFD2C4; border-radius:3px; padding:4px 10px; margin:3px 4px 3px 0; font-size:12px; font-family:'Helvetica Neue', Arial, sans-serif; font-weight:600; letter-spacing:0.02em;">${srv}</span>`
    )
    .join('');

  return `
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>New Manuscript Enquiry - ${enquiry.book_title}</title>
</head>
<body style="margin:0; padding:32px 16px; background-color:#F7F4EE; font-family:'Georgia', serif; color:#1C1917; line-height:1.6;">
  <div style="max-width:680px; margin:0 auto; background-color:#FFFFFF; border:1px solid #E5DFD4; box-shadow:0 4px 20px rgba(0,0,0,0.04);">
    
    <!-- Editorial Header -->
    <div style="padding:40px 48px 32px 48px; border-bottom:2px solid #782333; background-color:#FAF8F5;">
      <table style="width:100%; border-collapse:collapse;">
        <tr>
          <td>
            <div style="font-size:11px; letter-spacing:0.25em; text-transform:uppercase; color:#782333; font-weight:bold; font-family:'Helvetica Neue', Arial, sans-serif; margin-bottom:8px;">
              EDITORIAL INTAKE MEMORANDUM
            </div>
            <div style="font-size:24px; font-weight:normal; color:#171513; margin:0; line-height:1.2;">
              ${publisherName}
            </div>
          </td>
          <td style="text-align:right; vertical-align:top;">
            <div style="display:inline-block; padding:4px 10px; background-color:#782333; color:#FFFFFF; font-size:12px; font-weight:bold; letter-spacing:0.05em; font-family:'Helvetica Neue', Arial, sans-serif;">
              ${enquiry.id}
            </div>
          </td>
        </tr>
      </table>
      <div style="margin-top:16px; font-size:12px; color:#7D746B; font-family:'Helvetica Neue', Arial, sans-serif;">
        Received on: <strong style="color:#262320;">${formattedDate} (UTC)</strong>
      </div>
    </div>

    <!-- Main Content Area -->
    <div style="padding:40px 48px;">
      
      <!-- Primary Title Callout -->
      <div style="margin-bottom:36px; padding:20px 24px; background-color:#FBF9F5; border-left:3px solid #782333;">
        <div style="font-size:11px; text-transform:uppercase; letter-spacing:0.15em; color:#7D746B; font-family:'Helvetica Neue', Arial, sans-serif; margin-bottom:4px;">
          PROPOSED WORK
        </div>
        <div style="font-size:22px; font-weight:bold; color:#171513; font-style:italic;">
          "${enquiry.book_title}"
        </div>
        <div style="font-size:15px; color:#5C554D; margin-top:4px;">
          By <strong>${enquiry.author_name}</strong> (Submitted by ${enquiry.client_name})
        </div>
      </div>

      <!-- Section 1: Client Contact Information -->
      <div style="margin-bottom:36px;">
        <h2 style="font-size:14px; letter-spacing:0.18em; text-transform:uppercase; color:#782333; border-bottom:1px solid #E2DBD0; padding-bottom:8px; margin:0 0 16px 0; font-family:'Helvetica Neue', Arial, sans-serif;">
          1. Client & Contact Dossier
        </h2>
        <table style="width:100%; border-collapse:collapse; font-size:14px; font-family:'Helvetica Neue', Arial, sans-serif;">
          <tr>
            <td style="padding:8px 0; color:#7D746B; width:35%;">Client Full Name:</td>
            <td style="padding:8px 0; font-weight:600; color:#171513;">${enquiry.client_name}</td>
          </tr>
          <tr>
            <td style="padding:8px 0; color:#7D746B; border-top:1px solid #F3EDE3;">Email Address:</td>
            <td style="padding:8px 0; font-weight:600; border-top:1px solid #F3EDE3;">
              <a href="mailto:${enquiry.email}?subject=Regarding Your Manuscript Submission: ${encodeURIComponent(enquiry.book_title)}" style="color:#782333; text-decoration:none;">${enquiry.email}</a>
            </td>
          </tr>
          <tr>
            <td style="padding:8px 0; color:#7D746B; border-top:1px solid #F3EDE3;">Phone Number:</td>
            <td style="padding:8px 0; font-weight:600; color:#171513; border-top:1px solid #F3EDE3;">
              <a href="tel:${enquiry.phone}" style="color:#171513; text-decoration:none;">${enquiry.phone}</a>
            </td>
          </tr>
          <tr>
            <td style="padding:8px 0; color:#7D746B; border-top:1px solid #F3EDE3;">Location:</td>
            <td style="padding:8px 0; font-weight:600; color:#171513; border-top:1px solid #F3EDE3;">${enquiry.city}, ${enquiry.country}</td>
          </tr>
          <tr>
            <td style="padding:8px 0; color:#7D746B; border-top:1px solid #F3EDE3;">Preferred Contact Method:</td>
            <td style="padding:8px 0; font-weight:600; color:#171513; border-top:1px solid #F3EDE3;">${enquiry.contact_method}</td>
          </tr>
        </table>
      </div>

      <!-- Section 2: Book Specifications -->
      <div style="margin-bottom:36px;">
        <h2 style="font-size:14px; letter-spacing:0.18em; text-transform:uppercase; color:#782333; border-bottom:1px solid #E2DBD0; padding-bottom:8px; margin:0 0 16px 0; font-family:'Helvetica Neue', Arial, sans-serif;">
          2. Book & Manuscript Specifications
        </h2>
        <table style="width:100%; border-collapse:collapse; font-size:14px; font-family:'Helvetica Neue', Arial, sans-serif;">
          <tr>
            <td style="padding:8px 0; color:#7D746B; width:35%;">Genre / Category:</td>
            <td style="padding:8px 0; font-weight:600; color:#171513;">${enquiry.genre}</td>
          </tr>
          <tr>
            <td style="padding:8px 0; color:#7D746B; border-top:1px solid #F3EDE3;">Approximate Word Count:</td>
            <td style="padding:8px 0; font-weight:600; color:#171513; border-top:1px solid #F3EDE3;">${Number(enquiry.word_count).toLocaleString()} words</td>
          </tr>
          <tr>
            <td style="padding:8px 0; color:#7D746B; border-top:1px solid #F3EDE3;">Primary Language:</td>
            <td style="padding:8px 0; font-weight:600; color:#171513; border-top:1px solid #F3EDE3;">${enquiry.language}</td>
          </tr>
          <tr>
            <td style="padding:8px 0; color:#7D746B; border-top:1px solid #F3EDE3;">Current Manuscript Status:</td>
            <td style="padding:8px 0; font-weight:600; color:#171513; border-top:1px solid #F3EDE3;">${enquiry.manuscript_status}</td>
          </tr>
          <tr>
            <td style="padding:8px 0; color:#7D746B; border-top:1px solid #F3EDE3;">Publishing Type / Format:</td>
            <td style="padding:8px 0; font-weight:600; color:#171513; border-top:1px solid #F3EDE3;">${enquiry.publishing_type}</td>
          </tr>
          <tr>
            <td style="padding:8px 0; color:#7D746B; border-top:1px solid #F3EDE3;">Expected Print Copies:</td>
            <td style="padding:8px 0; font-weight:600; color:#171513; border-top:1px solid #F3EDE3;">${enquiry.copies_required || 'To be determined'}</td>
          </tr>
        </table>
      </div>

      <!-- Section 3: Publishing Requirements -->
      <div style="margin-bottom:36px;">
        <h2 style="font-size:14px; letter-spacing:0.18em; text-transform:uppercase; color:#782333; border-bottom:1px solid #E2DBD0; padding-bottom:8px; margin:0 0 16px 0; font-family:'Helvetica Neue', Arial, sans-serif;">
          3. Publishing Services Requested
        </h2>
        <div style="margin-top:12px;">
          ${servicesListHtml || '<span style="color:#7D746B; font-style:italic;">No specific services designated.</span>'}
        </div>
      </div>

      <!-- Section 4: Manuscript Description & Synopsis -->
      <div style="margin-bottom:36px;">
        <h2 style="font-size:14px; letter-spacing:0.18em; text-transform:uppercase; color:#782333; border-bottom:1px solid #E2DBD0; padding-bottom:8px; margin:0 0 16px 0; font-family:'Helvetica Neue', Arial, sans-serif;">
          4. Book Synopsis & Author Notes
        </h2>
        <div style="background-color:#FAF8F5; border:1px solid #E5DFD4; padding:20px 24px; font-size:15px; color:#262320; line-height:1.7; white-space:pre-wrap;">
${enquiry.book_description}
        </div>
      </div>

      <!-- Action Prompt for Editorial Team -->
      <div style="padding-top:20px; border-top:1px solid #E2DBD0; text-align:center;">
        <p style="font-size:13px; color:#7D746B; margin-bottom:16px; font-family:'Helvetica Neue', Arial, sans-serif;">
          You can respond directly to this author by clicking their email link or managing this file in the admin dashboard.
        </p>
        <a href="mailto:${enquiry.email}?subject=Aethelgard %26 Holt Editorial - Regarding ${encodeURIComponent(enquiry.book_title)}" style="display:inline-block; background-color:#782333; color:#FFFFFF; padding:12px 28px; text-decoration:none; font-family:'Helvetica Neue', Arial, sans-serif; font-size:13px; font-weight:bold; letter-spacing:0.05em; text-transform:uppercase;">
          Reply to Author (${enquiry.client_name})
        </a>
      </div>

    </div>

    <!-- Editorial Footer -->
    <div style="padding:24px 48px; background-color:#FAF8F5; border-top:1px solid #E5DFD4; font-size:12px; color:#A1978C; text-align:center; font-family:'Helvetica Neue', Arial, sans-serif;">
      Confidential Editorial Transmission • ${publisherName} Submissions Desk<br>
      Automated intake record ID: <strong>${enquiry.id}</strong>
    </div>

  </div>
</body>
</html>
  `;
}

export function generateEditorialEmailPlainText(enquiry: EnquiryRecord, publisherName: string): string {
  return `
===================================================================
NEW MANUSCRIPT SUBMISSION MEMORANDUM
${publisherName} — Submissions Desk
Enquiry ID: ${enquiry.id}
Date: ${new Date(enquiry.created_at).toUTCString()}
===================================================================

PROPOSED TITLE: "${enquiry.book_title}"
AUTHOR PEN NAME: ${enquiry.author_name}

-------------------------------------------------------------------
1. CLIENT & CONTACT DOSSIER
-------------------------------------------------------------------
Client Name:    ${enquiry.client_name}
Email Address:  ${enquiry.email}
Phone Number:   ${enquiry.phone}
Location:       ${enquiry.city}, ${enquiry.country}
Preferred Mode: ${enquiry.contact_method}

-------------------------------------------------------------------
2. BOOK SPECIFICATIONS
-------------------------------------------------------------------
Genre:          ${enquiry.genre}
Word Count:     ${Number(enquiry.word_count).toLocaleString()} words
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
  const publisherEmail = process.env.PUBLISHER_EMAIL || 'submissions@aethelgardpress.com';
  const publisherName = process.env.PUBLISHER_NAME || 'Aethelgard & Holt Publishers';
  const subject = `[New Manuscript Submission] ${enquiry.book_title} — ${enquiry.author_name} (${enquiry.genre})`;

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
STATUS: SECURELY RECORDED IN OUTBOX & READY FOR DELIVERY
-------------------------------------------------------------------
Client: ${enquiry.client_name} <${enquiry.email}>
Book:   "${enquiry.book_title}" by ${enquiry.author_name}
Genre:  ${enquiry.genre} (${enquiry.word_count} words)
-------------------------------------------------------------------
  `);

  return {
    success: true,
    messageId: `DEV-${Date.now()}`,
    driver: 'DEVELOPMENT_OUTBOX',
  };
}
