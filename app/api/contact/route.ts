import { NextResponse } from 'next/server';
import { buildLeadEmailHtml } from '../../../components/email/leadEmailTemplate';

function isValidPhone(phone: string) {
  const digits = (phone || '').replace(/\D/g, '');

  if (digits.startsWith('91')) {
    return digits.length === 12;
  }

  return digits.length === 10;
}

export async function POST(request) {
  try {
    const apiKey = process.env.RESEND_API_KEY;
    const recipientEmail = process.env.LEAD_RECIPIENT_EMAIL || 'goalsfloors.world@gmail.com';

    if (!apiKey) {
      return NextResponse.json(
        { success: false, error: 'RESEND_API_KEY is not configured.' },
        { status: 500 }
      );
    }

    const body = await request.json();
    const { name, email, phone, message, interest } = body;

    if (!isValidPhone(phone)) {
      return NextResponse.json(
        {
          success: false,
          error: 'Phone must be exactly 10 digits, or 12 digits when starting with 91 (+91 allowed).',
        },
        { status: 400 }
      );
    }

    const html = buildLeadEmailHtml({ name, email, phone, message, interest });

    const resendResponse = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from: 'Goals Floors Website <onboarding@resend.dev>',
        to: [recipientEmail],
        subject: `New Lead: ${name} is interested in ${interest}`,
        html,
      }),
    });

    const data = await resendResponse.json();

    if (!resendResponse.ok) {
      return NextResponse.json({ success: false, error: data }, { status: resendResponse.status });
    }

    return NextResponse.json({ success: true, data });
  } catch (error) {
    return NextResponse.json(
      { success: false, error: error instanceof Error ? error.message : 'Unknown server error' },
      { status: 500 }
    );
  }
}