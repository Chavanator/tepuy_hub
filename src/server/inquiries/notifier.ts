import type { InquiryEnv, InquiryRecord } from './types';

/**
 * Notificación interna. No debe bloquear ni romper la respuesta al usuario:
 * el endpoint la ejecuta con .catch().
 */
export async function notifyInquiry(record: InquiryRecord, env: InquiryEnv): Promise<void> {
  console.info(
    '[inquiry]',
    JSON.stringify({
      reference: record.reference,
      service: record.service,
      locale: record.locale,
      createdAt: record.createdAt,
    }),
  );

  if (!env.INQUIRY_WEBHOOK_URL) return;

  const response = await fetch(env.INQUIRY_WEBHOOK_URL, {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify({
      type: 'inquiry.created',
      reference: record.reference,
      service: record.service,
      details: JSON.parse(record.detailsJson),
      fullName: record.fullName,
      email: record.email,
      phone: record.phone,
      country: record.country,
      comments: record.comments,
      locale: record.locale,
      sourcePage: record.sourcePage,
      createdAt: record.createdAt,
    }),
    signal: AbortSignal.timeout(5000),
  });

  if (!response.ok) {
    throw new Error(`Inquiry webhook responded with ${response.status}`);
  }
}
