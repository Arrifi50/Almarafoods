import { NextResponse } from 'next/server';
import { sendContactEmail } from '@/lib/email/send-contact-email';
import { contactSchema } from '@/lib/validations/contact';

export async function POST(request: Request) {
  try {
    const payload = await request.json();
    const parsed = contactSchema.safeParse(payload);

    if (!parsed.success) {
      return NextResponse.json(
        { ok: false, errors: parsed.error.flatten().fieldErrors },
        { status: 400 },
      );
    }

    if (parsed.data._honeypot) {
      return NextResponse.json({ ok: true });
    }

    await sendContactEmail(parsed.data);

    return NextResponse.json({ ok: true });
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Unknown error';

    return NextResponse.json({ ok: false, error: message }, { status: 500 });
  }
}
