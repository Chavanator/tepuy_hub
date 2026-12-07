import type { InquiryInput, InquiryRecord, D1Database } from './types';

const REFERENCE_ALPHABET = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';

export function generateReference(): string {
  const bytes = crypto.getRandomValues(new Uint8Array(6));
  let code = '';
  for (const byte of bytes) {
    code += REFERENCE_ALPHABET[byte % REFERENCE_ALPHABET.length];
  }
  return `TPY-${code}`;
}

export function getClientIp(request: Request): string {
  const cloudflareIp = request.headers.get('CF-Connecting-IP');
  if (cloudflareIp) return cloudflareIp.trim();

  const forwarded = request.headers.get('X-Forwarded-For');
  if (forwarded) return forwarded.split(',')[0]?.trim() || 'unknown';

  return 'unknown';
}

export async function hashIp(ip: string, salt: string): Promise<string> {
  const data = new TextEncoder().encode(`${salt}:${ip}`);
  const digest = await crypto.subtle.digest('SHA-256', data);
  return Array.from(new Uint8Array(digest))
    .map((byte) => byte.toString(16).padStart(2, '0'))
    .join('');
}

export async function countRecentInquiries(
  db: D1Database,
  ipHash: string,
  windowMinutes = 15,
): Promise<number> {
  const cutoff = new Date(Date.now() - windowMinutes * 60 * 1000).toISOString();
  const row = await db
    .prepare('SELECT COUNT(*) AS total FROM inquiries WHERE ip_hash = ? AND created_at >= ?')
    .bind(ipHash, cutoff)
    .first<{ total: number | string }>();

  return Number(row?.total ?? 0);
}

export async function insertInquiry(db: D1Database, record: InquiryRecord): Promise<void> {
  await db
    .prepare(
      `INSERT INTO inquiries (
        id, reference, service, details_json, full_name, email, phone, country,
        comments, locale, source_page, status, ip_hash, created_at
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 'new', ?, ?)`,
    )
    .bind(
      record.id,
      record.reference,
      record.service,
      record.detailsJson,
      record.fullName,
      record.email,
      record.phone,
      record.country,
      record.comments,
      record.locale,
      record.sourcePage,
      record.ipHash,
      record.createdAt,
    )
    .run();
}

export async function createInquiry(
  db: D1Database,
  data: InquiryInput,
  ipHash: string,
): Promise<InquiryRecord> {
  const baseRecord = {
    id: crypto.randomUUID(),
    service: data.service,
    detailsJson: JSON.stringify(data.details),
    fullName: data.fullName,
    email: data.email,
    phone: data.phone,
    country: data.country ?? null,
    comments: data.comments ?? null,
    locale: data.locale,
    sourcePage: data.sourcePage ?? null,
    ipHash,
    createdAt: new Date().toISOString(),
  };

  let lastError: unknown;

  for (let attempt = 0; attempt < 4; attempt += 1) {
    const record: InquiryRecord = { ...baseRecord, reference: generateReference() };
    try {
      await insertInquiry(db, record);
      return record;
    } catch (error) {
      lastError = error;
      const message = error instanceof Error ? error.message : String(error);
      if (!message.includes('UNIQUE') || !message.includes('reference')) throw error;
    }
  }

  throw lastError instanceof Error ? lastError : new Error('Could not generate a unique reference');
}
