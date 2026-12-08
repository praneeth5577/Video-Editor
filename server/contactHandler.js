import crypto from 'node:crypto';
import fs from 'node:fs/promises';
import path from 'node:path';
import nodemailer from 'nodemailer';

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const DEFAULT_RECIPIENT = 'vundavillipraneethkumar@gmail.com';

function sanitizeHeaderValue(value) {
  return String(value || '')
    .replace(/[\r\n]+/g, ' ')
    .trim();
}

function escapeHtml(value) {
  return String(value || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export function validateInquiry(payload = {}) {
  const name = typeof payload.name === 'string' ? payload.name.trim() : '';
  const email = typeof payload.email === 'string' ? payload.email.trim() : '';
  const service =
    typeof payload.service === 'string' && payload.service.trim()
      ? payload.service.trim().slice(0, 120)
      : 'Video Editing Inquiry';
  const message = typeof payload.message === 'string' ? payload.message.trim() : '';

  const fieldErrors = {};

  if (name.length < 2 || name.length > 120) {
    fieldErrors.name = 'Please enter your name (2 to 120 characters).';
  }
  if (!EMAIL_REGEX.test(email) || email.length > 200) {
    fieldErrors.email = 'Please enter a valid email address.';
  }
  if (message.length < 15 || message.length > 5000) {
    fieldErrors.message = 'Please share a project brief (15 to 5000 characters).';
  }

  return {
    valid: Object.keys(fieldErrors).length === 0,
    fieldErrors,
    data: { name, email, service, message },
  };
}

async function saveInquiryToFile(inquiry) {
  const dataDir = path.resolve(process.cwd(), 'data');
  const filePath = path.join(dataDir, 'inquiries.json');

  await fs.mkdir(dataDir, { recursive: true });

  let existing = [];
  try {
    const raw = await fs.readFile(filePath, 'utf8');
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed)) {
      existing = parsed;
    }
  } catch (err) {
    if (err?.code !== 'ENOENT') {
      throw err;
    }
  }

  existing.unshift(inquiry);
  await fs.writeFile(filePath, JSON.stringify(existing, null, 2), 'utf8');
}

async function sendInquiryEmail({ id, createdAt, name, email, service, message }) {
  const smtpUser = process.env.SMTP_USER?.trim();
  const smtpPass = process.env.SMTP_PASS?.trim();

  if (!smtpUser || !smtpPass) {
    return { sent: false, configured: false };
  }

  const smtpHost = process.env.SMTP_HOST?.trim() || 'smtp.gmail.com';
  const smtpPort = Number(process.env.SMTP_PORT) || 465;
  const recipient = process.env.CONTACT_TO_EMAIL?.trim() || DEFAULT_RECIPIENT;

  const transporter = nodemailer.createTransport({
    host: smtpHost,
    port: smtpPort,
    secure: smtpPort === 465,
    auth: {
      user: smtpUser,
      pass: smtpPass,
    },
  });

  const safeSubjectService = sanitizeHeaderValue(service);
  const safeSubjectName = sanitizeHeaderValue(name);

  await transporter.sendMail({
    from: `"Portfolio Inquiry" <${smtpUser}>`,
    to: recipient,
    replyTo: sanitizeHeaderValue(email),
    subject: `[Video Editing Inquiry] ${safeSubjectService} — ${safeSubjectName}`,
    text: [
      `New Project Inquiry (${id})`,
      `Received: ${createdAt}`,
      '',
      `Name: ${name}`,
      `Email: ${email}`,
      `Project Type: ${service}`,
      '',
      'Project Brief:',
      message,
    ].join('\n'),
    html: `
      <div style="background:#050505;color:#ffffff;font-family:Inter,Arial,sans-serif;padding:28px;border:1px solid #222;">
        <p style="color:#D20A20;font-size:11px;letter-spacing:2px;text-transform:uppercase;margin:0 0 8px;">
          NEW PROJECT INQUIRY // ${escapeHtml(id)}
        </p>
        <h2 style="margin:0 0 20px;font-size:22px;letter-spacing:1px;text-transform:uppercase;">
          ${escapeHtml(service)}
        </h2>
        <table style="width:100%;border-collapse:collapse;margin-bottom:20px;font-size:14px;">
          <tr>
            <td style="padding:8px 0;color:#999;width:120px;">Name</td>
            <td style="padding:8px 0;color:#fff;">${escapeHtml(name)}</td>
          </tr>
          <tr>
            <td style="padding:8px 0;color:#999;">Email</td>
            <td style="padding:8px 0;color:#fff;"><a href="mailto:${escapeHtml(email)}" style="color:#D20A20;">${escapeHtml(email)}</a></td>
          </tr>
          <tr>
            <td style="padding:8px 0;color:#999;">Received</td>
            <td style="padding:8px 0;color:#ccc;">${escapeHtml(createdAt)}</td>
          </tr>
        </table>
        <div style="border-top:1px solid #222;padding-top:16px;">
          <p style="color:#999;font-size:11px;letter-spacing:2px;text-transform:uppercase;margin:0 0 8px;">PROJECT BRIEF</p>
          <p style="white-space:pre-wrap;line-height:1.6;color:#eee;margin:0;">${escapeHtml(message)}</p>
        </div>
      </div>
    `,
  });

  return { sent: true, configured: true };
}

export async function processContactInquiry(payload, options = {}) {
  const { allowFileStorage = true } = options;
  const validation = validateInquiry(payload);

  if (!validation.valid) {
    const firstError = Object.values(validation.fieldErrors)[0] || 'Invalid form submission.';
    return {
      status: 400,
      body: {
        ok: false,
        error: firstError,
        fieldErrors: validation.fieldErrors,
      },
    };
  }

  const inquiry = {
    id: crypto.randomUUID(),
    createdAt: new Date().toISOString(),
    ...validation.data,
  };

  let emailResult = { sent: false, configured: false };
  let emailError = null;

  try {
    emailResult = await sendInquiryEmail(inquiry);
  } catch (err) {
    emailError = err;
    console.error('[contact] Email delivery failed:', err?.message || err);
  }

  let saved = false;
  if (allowFileStorage) {
    try {
      await saveInquiryToFile({
        ...inquiry,
        emailSent: emailResult.sent,
      });
      saved = true;
    } catch (err) {
      console.error('[contact] File storage failed:', err?.message || err);
    }
  }

  if (emailResult.sent) {
    return {
      status: 201,
      body: {
        ok: true,
        id: inquiry.id,
        emailSent: true,
        saved,
        message: 'Thank you! Your project inquiry has been sent directly to Praneeth.',
      },
    };
  }

  if (saved) {
    return {
      status: 201,
      body: {
        ok: true,
        id: inquiry.id,
        emailSent: false,
        saved: true,
        message: emailError
          ? 'Your inquiry was saved on the server, though email delivery failed. Check SMTP settings in .env.'
          : 'Your inquiry was saved on the server! Add SMTP_USER and SMTP_PASS in .env to also send Gmail notifications.',
      },
    };
  }

  return {
    status: 503,
    body: {
      ok: false,
      error: emailError
        ? 'Email delivery failed on the server. Please verify SMTP credentials or reach out via WhatsApp.'
        : 'Contact email delivery is not configured yet (set SMTP_USER and SMTP_PASS).',
    },
  };
}

export async function handleContactHttp(req, res, options = {}) {
  let payload = req.body;
  if (typeof payload === 'string') {
    try {
      payload = JSON.parse(payload);
    } catch {
      return res.status(400).json({ ok: false, error: 'Invalid JSON request body.' });
    }
  }

  const result = await processContactInquiry(payload || {}, options);
  return res.status(result.status).json(result.body);
}
