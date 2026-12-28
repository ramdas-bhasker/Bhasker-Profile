import { NextResponse } from 'next/server';
import { Resend } from 'resend';

export const runtime = 'nodejs';

const DEFAULT_TO_EMAIL = 'ramdas.bhasker@gmail.com';
const DEFAULT_FROM_EMAIL = 'Bhasker Portfolio <onboarding@resend.dev>';

function escapeHtml(value: string) {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const name = typeof body.name === 'string' ? body.name.trim() : '';
    const email = typeof body.email === 'string' ? body.email.trim() : '';
    const service = typeof body.service === 'string' ? body.service.trim() : '';
    const message = typeof body.message === 'string' ? body.message.trim() : '';
    const apiKey = process.env.RESEND_API_KEY?.trim();
    const toEmail = process.env.CONTACT_TO_EMAIL?.trim() || DEFAULT_TO_EMAIL;
    const fromEmail = process.env.RESEND_FROM_EMAIL?.trim() || DEFAULT_FROM_EMAIL;

    if (!name || !email || !service || !message) {
      return NextResponse.json(
        { success: false, error: 'Name, email, service, and message are required.' },
        { status: 400 }
      );
    }

    if (!/^([^\s@]+)@([^\s@]+)\.([^\s@]+)$/.test(email)) {
      return NextResponse.json(
        { success: false, error: 'Please provide a valid email address.' },
        { status: 400 }
      );
    }

    if (!apiKey) {
      console.error('Resend configuration is missing. Set RESEND_API_KEY.');
      return NextResponse.json(
        { success: false, error: 'Email service is not configured. Please set RESEND_API_KEY.' },
        { status: 503 }
      );
    }

    const resend = new Resend(apiKey);

    const safeName = escapeHtml(name);
    const safeEmail = escapeHtml(email);
    const safeService = escapeHtml(service);
    const safeMessage = escapeHtml(message);

    const { error } = await resend.emails.send({
      from: fromEmail,
      to: [toEmail],
      replyTo: email,
      subject: `${service} Inquiry from ${name}`,
      text: `Name: ${name}\nEmail: ${email}\nService: ${service}\n\nMessage:\n${message}`,
      html: `
        <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; padding: 36px; background-color: #081420; color: #eaf3ec; border-radius: 20px;">
          <h1 style="color: #8bbb92; margin: 0 0 24px 0; font-size: 24px;">New Portfolio Inquiry</h1>
          <div style="background-color: rgba(255,255,255,0.05); padding: 24px; border-radius: 14px; border: 1px solid rgba(139,187,146,0.2);">
            <p style="margin: 0 0 10px 0;"><strong style="color: #8bbb92;">Name:</strong> ${safeName}</p>
            <p style="margin: 0 0 10px 0;"><strong style="color: #8bbb92;">Email:</strong> ${safeEmail}</p>
            <p style="margin: 0 0 20px 0;"><strong style="color: #8bbb92;">Service:</strong> ${safeService}</p>
            <div style="margin-top: 20px; padding-top: 20px; border-top: 1px solid rgba(255,255,255,0.12);">
              <p style="margin: 0; line-height: 1.65; white-space: pre-wrap;">${safeMessage}</p>
            </div>
          </div>
          <p style="margin-top: 28px; font-size: 12px; color: rgba(234,243,236,0.5); text-align: center;">
            Sent from Bhasker Ramdas Portfolio via Resend
          </p>
        </div>
      `,
    });

    if (error) {
      console.error('Resend Error:', error);
      return NextResponse.json(
        { success: false, error: 'Unable to send your message right now.' },
        { status: 502 }
      );
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Mail Error:', error);
    return NextResponse.json(
      { success: false, error: 'Unable to send your message right now.' },
      { status: 500 }
    );
  }
}
