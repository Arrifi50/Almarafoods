import { Resend } from 'resend';
import type { ContactInput } from '@/lib/validations/contact';

export async function sendContactEmail(input: ContactInput) {
  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_EMAIL || process.env.NEXT_PUBLIC_CONTACT_EMAIL || 'almarafoods@gmail.com';

  if (!apiKey) {
    throw new Error('RESEND_API_KEY is not configured.');
  }

  const resend = new Resend(apiKey);
  const html = `
    <h2>Nouvelle commande Almarafoods</h2>
    <p><strong>Nom :</strong> ${escapeHtml(input.name)}</p>
    <p><strong>Société :</strong> ${escapeHtml(input.company || '-')}</p>
    <p><strong>Email :</strong> ${escapeHtml(input.email)}</p>
    <p><strong>Téléphone / WhatsApp :</strong> ${escapeHtml(input.phone || '-')}</p>
    <p><strong>Message :</strong><br />${escapeHtml(input.message).replace(/\n/g, '<br />')}</p>
  `;

  return resend.emails.send({
    from: 'Almarafoods <onboarding@resend.dev>',
    to,
    replyTo: input.email,
    subject: `Commande rapide Almarafoods - ${input.name}`,
    html,
  });
}

function escapeHtml(value: string) {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}
