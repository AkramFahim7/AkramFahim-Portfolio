import nodemailer from 'nodemailer';

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function sanitize(value) {
  return String(value ?? '').trim();
}

function escapeHtml(text) {
  return text
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

function buildEmailHtml({ name, email, subject, message }) {
  return `
    <div style="font-family: Arial, sans-serif; line-height: 1.6; color: #111827; max-width: 600px;">
      <h2 style="color: #047857; margin-bottom: 12px;">New Portfolio Inquiry</h2>
      <p><strong>From:</strong> ${escapeHtml(name)} (&lt;${escapeHtml(email)}&gt;)</p>
      <p><strong>Subject:</strong> ${escapeHtml(subject)}</p>
      <hr style="border: none; border-top: 1px solid #e5e7eb; margin: 16px 0;" />
      <p style="white-space: pre-wrap;">${escapeHtml(message)}</p>
    </div>
  `;
}

async function sendViaResend({ name, email, subject, message }) {
  const apiKey = process.env.RESEND_API_KEY;
  const toEmail = process.env.CONTACT_TO_EMAIL || 'makram549430@gmail.com';
  const fromEmail = process.env.CONTACT_FROM_EMAIL || 'Portfolio Contact <onboarding@resend.dev>';

  const response = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${apiKey}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      from: fromEmail,
      to: [toEmail],
      reply_to: email,
      subject: `[Portfolio] ${subject}`,
      text: `From: ${name} <${email}>\nSubject: ${subject}\n\n${message}`,
      html: buildEmailHtml({ name, email, subject, message }),
    }),
  });

  if (!response.ok) {
    const detail = await response.text();
    throw new Error(`Resend API error (${response.status}): ${detail}`);
  }
}

async function sendViaSmtp({ name, email, subject, message }) {
  const port = Number(process.env.SMTP_PORT || 465);
  const secure = process.env.SMTP_SECURE ? process.env.SMTP_SECURE === 'true' : port === 465;
  const toEmail = process.env.CONTACT_TO_EMAIL || 'makram549430@gmail.com';

  const transporter = nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port,
    secure,
    auth: {
      user: process.env.SMTP_USER,
      pass: process.env.SMTP_PASS,
    },
  });

  await transporter.sendMail({
    from: `"${name.replaceAll('"', '')}" <${process.env.SMTP_USER}>`,
    to: toEmail,
    replyTo: email,
    subject: `[Portfolio] ${subject}`,
    text: `From: ${name} <${email}>\nSubject: ${subject}\n\n${message}`,
    html: buildEmailHtml({ name, email, subject, message }),
  });
}

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ error: 'Method not allowed. Use POST.' });
  }

  let body = req.body;
  if (typeof body === 'string') {
    try {
      body = JSON.parse(body);
    } catch {
      return res.status(400).json({ error: 'Invalid JSON request body.' });
    }
  }

  const name = sanitize(body?.name);
  const email = sanitize(body?.email);
  const subject = sanitize(body?.subject);
  const message = sanitize(body?.message);
  const honeypot = sanitize(body?.website);

  // Silent acceptance for bot submissions filling the hidden honeypot field
  if (honeypot) {
    return res.status(200).json({ ok: true, message: 'Message received.' });
  }

  if (name.length < 2 || name.length > 100) {
    return res.status(400).json({ error: 'Please provide your name (2–100 characters).' });
  }

  if (!EMAIL_REGEX.test(email) || email.length > 160) {
    return res.status(400).json({ error: 'Please provide a valid email address.' });
  }

  if (subject.length < 3 || subject.length > 150) {
    return res.status(400).json({ error: 'Please provide a subject (3–150 characters).' });
  }

  if (message.length < 10 || message.length > 4000) {
    return res.status(400).json({ error: 'Please provide a message (10–4000 characters).' });
  }

  const hasResend = Boolean(process.env.RESEND_API_KEY);
  const hasSmtp = Boolean(process.env.SMTP_HOST && process.env.SMTP_USER && process.env.SMTP_PASS);

  if (!hasResend && !hasSmtp) {
    return res.status(503).json({
      error:
        'Email delivery service is not configured yet. Please configure RESEND_API_KEY or SMTP environment variables, or email makram549430@gmail.com directly.',
    });
  }

  try {
    if (hasResend) {
      await sendViaResend({ name, email, subject, message });
    } else {
      await sendViaSmtp({ name, email, subject, message });
    }

    return res.status(200).json({
      ok: true,
      message: 'Your message has been sent successfully. Thank you for reaching out!',
    });
  } catch (error) {
    console.error('Contact form delivery failed:', error);
    return res.status(500).json({
      error: 'Unable to send your message right now. Please try again or email directly.',
    });
  }
}

