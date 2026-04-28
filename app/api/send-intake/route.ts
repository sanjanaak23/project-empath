/* app/api/send-intake/route.ts
 * POST /api/send-intake
 * Receives: intake form data (fullName, email, phone, etc.)
 * Sends email to therapist + auto-reply to client
 * Uses: RESEND_API_KEY
 *
 * ⚠️  RESEND FREE-TIER RULES:
 *   • "from" must be onboarding@resend.dev  (or your verified domain)
 *   • "to"   must be your verified email address
 *   Until you add a custom domain in Resend, both therapist email
 *   AND client auto-reply go to YOUR verified address.
 */

import { NextResponse } from 'next/server';
import { Resend } from 'resend';

const resend = new Resend(process.env.RESEND_API_KEY);

// ✅ YOUR email — must match the address you verified in Resend dashboard
const THERAPIST_EMAIL = 'sanjana23112004@gmail.com';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const {
      fullName, email, phone, preferredContact,
      concerns, previousTherapy, goals,
      availability, timezone, urgent,
    } = body;

    // Validate required fields
    if (!fullName || !email || !phone || !concerns || !availability) {
      return NextResponse.json({ message: 'Missing required fields' }, { status: 400 });
    }

    if (!process.env.RESEND_API_KEY) {
      console.error('Missing RESEND_API_KEY — intake form cannot send emails');
      return NextResponse.json(
        { success: false, note: 'Email skipped — no RESEND_API_KEY configured' },
        { status: 500 }
      );
    }

    // ── 1. Email to therapist (you) ──────────────────────────────────────────
    const { data: therapistData, error: therapistError } = await resend.emails.send({
      from: 'Intake Form <onboarding@resend.dev>',
      to: [THERAPIST_EMAIL],                  // ✅ your verified email
      replyTo: email,                          // clicking Reply goes to the client
      subject: `New Intake Form: ${fullName}`,
      html: `
        <div style="font-family:Georgia,serif;max-width:600px;margin:0 auto;color:#2A1A12;">
          <h2 style="color:#C4714A;">New Therapy Intake Submission</h2>
          <hr style="border-color:#EDE0C8;" />
          <h3>Contact Information</h3>
          <p><strong>Name:</strong> ${fullName}</p>
          <p><strong>Email:</strong> ${email}</p>
          <p><strong>Phone:</strong> ${phone}</p>
          <p><strong>Preferred Contact:</strong> ${preferredContact ?? 'Not specified'}</p>
          <hr style="border-color:#EDE0C8;" />
          <h3>Presenting Concerns</h3>
          <p><strong>Concerns:</strong> ${concerns}</p>
          <p><strong>Previous Therapy:</strong> ${previousTherapy ?? 'Not specified'}</p>
          <p><strong>Goals:</strong> ${goals || 'Not specified'}</p>
          <hr style="border-color:#EDE0C8;" />
          <h3>Scheduling</h3>
          <p><strong>Availability:</strong> ${availability}</p>
          <p><strong>Timezone:</strong> ${timezone || 'Not specified'}</p>
          <p><strong>Urgent:</strong> ${urgent}</p>
          <hr style="border-color:#EDE0C8;" />
          <p style="color:#6B5040;font-size:12px;"><em>Submitted via heal · held · heard intake form.</em></p>
        </div>
      `,
    });

    if (therapistError) {
      console.error('Resend error (therapist email):', therapistError);
      return NextResponse.json(
        { message: `Failed to send notification email: ${therapistError.message}` },
        { status: 500 }
      );
    }

    console.log('Therapist email sent, id:', therapistData?.id);

    // ── 2. Auto-reply to client ───────────────────────────────────────────────
    // On Resend free tier, "to" must also be your verified address.
    // Once you add a verified domain, change this to: to: [email]
    const autoReplyTo = THERAPIST_EMAIL; // 🔄 swap to `email` when you have a verified domain

    const { data: replyData, error: replyError } = await resend.emails.send({
      from: 'Dr. Maya Reynolds <onboarding@resend.dev>',
      to: [autoReplyTo],
      subject: `[AUTO-REPLY for ${email}] I received your intake form — heal · held · heard`,
      html: `
        <div style="font-family:Georgia,serif;max-width:600px;margin:0 auto;color:#2A1A12;background:#FDFAF5;padding:40px;border-radius:16px;">
          <p style="font-size:12px;letter-spacing:0.15em;text-transform:uppercase;color:#C4714A;">heal · held · heard</p>
          <h1 style="font-weight:300;color:#2A1A12;">Thank you, ${fullName}.</h1>

          <!-- Note shown only while on free Resend tier -->
          <p style="font-size:11px;color:#999;border:1px dashed #ccc;padding:8px;border-radius:8px;">
            ⚠️ <strong>Dev note:</strong> This auto-reply is forwarded to ${THERAPIST_EMAIL} because
            Resend free tier requires a verified sender domain to email arbitrary addresses.
            The client's address was: <strong>${email}</strong>
          </p>

          <p style="line-height:1.8;color:#6B5040;margin-top:16px;">
            I've received your intake information and I'm honoured you've reached out.
            I'll be in touch within 48 hours to schedule your free 15-minute consultation.
          </p>
          <p style="line-height:1.8;color:#6B5040;">
            In the meantime, feel free to explore the breathing exercises and wellness tools
            on the site — they're there for you whenever you need them.
          </p>
          <p style="margin-top:32px;color:#2A1A12;">Warmly,<br /><strong>Dr. Maya Reynolds, PsyD</strong></p>
          <hr style="border-color:#EDE0C8;margin-top:32px;" />
          <p style="font-size:11px;color:#6B5040;">
            This form is for non-urgent inquiries only. If you are in crisis or experiencing an emergency,
            please call <strong>988</strong> or your local emergency services.
          </p>
        </div>
      `,
    });

    if (replyError) {
      // Don't fail the whole request — the main notification already landed.
      console.warn('Auto-reply failed (non-fatal):', replyError);
    } else {
      console.log('Auto-reply sent, id:', replyData?.id);
    }

    return NextResponse.json({ success: true });

  } catch (err) {
    console.error('Intake route error:', err);
    return NextResponse.json({ message: 'Internal server error' }, { status: 500 });
  }
}