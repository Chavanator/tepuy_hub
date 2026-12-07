import type { APIRoute } from 'astro';
import { notifyInquiry } from '../../server/inquiries/notifier';
import {
  countRecentInquiries,
  createInquiry,
  generateReference,
  getClientIp,
  hashIp,
} from '../../server/inquiries/repository';
import { validateInquiry } from '../../server/inquiries/validation';
import type { InquiryEnv } from '../../server/inquiries/types';

export const prerender = false;

const RATE_LIMIT_MAX = 5;
const RATE_LIMIT_WINDOW_MINUTES = 15;
const MAX_BODY_BYTES = 32 * 1024;

function json(data: unknown, status = 200, extraHeaders: Record<string, string> = {}): Response {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      'content-type': 'application/json; charset=utf-8',
      'cache-control': 'no-store',
      ...extraHeaders,
    },
  });
}

function errorResponse(
  status: number,
  code: string,
  message: string,
  fields?: Record<string, string>,
  extraHeaders: Record<string, string> = {},
): Response {
  return json(
    {
      success: false,
      error: {
        code,
        message,
        ...(fields ? { fields } : {}),
      },
    },
    status,
    extraHeaders,
  );
}

function getEnv(locals: App.Locals): InquiryEnv | null {
  const runtime = (locals as unknown as { runtime?: { env?: InquiryEnv } }).runtime;
  return runtime?.env?.DB ? runtime.env : null;
}

export const POST: APIRoute = async ({ request, locals }) => {
  const env = getEnv(locals);
  if (!env) {
    return errorResponse(500, 'CONFIGURATION_ERROR', 'The inquiry service is not configured.');
  }

  const contentLength = Number(request.headers.get('content-length') ?? 0);
  if (contentLength > MAX_BODY_BYTES) {
    return errorResponse(400, 'PAYLOAD_TOO_LARGE', 'The request body is too large.');
  }

  let payload: unknown;
  try {
    payload = await request.json();
  } catch {
    return errorResponse(400, 'INVALID_JSON', 'The request body must be valid JSON.');
  }

  const body =
    typeof payload === 'object' && payload !== null ? (payload as Record<string, unknown>) : {};

  // Honeypot: un bot que rellena el campo oculto recibe un éxito falso y no toca D1.
  const honeypot = typeof body.website === 'string' ? body.website.trim() : '';
  if (honeypot) {
    return json({ success: true, data: { reference: generateReference() } }, 201);
  }

  const ip = getClientIp(request);
  const salt = env.INQUIRY_RATE_LIMIT_SALT ?? 'tepuy-hub-local-salt';

  try {
    const ipHash = await hashIp(ip, salt);
    const recent = await countRecentInquiries(env.DB, ipHash, RATE_LIMIT_WINDOW_MINUTES);

    if (recent >= RATE_LIMIT_MAX) {
      return errorResponse(
        429,
        'RATE_LIMITED',
        'Too many inquiries. Please try again later.',
        undefined,
        { 'Retry-After': String(RATE_LIMIT_WINDOW_MINUTES * 60) },
      );
    }

    const validation = validateInquiry(payload);
    if (!validation.ok) {
      return errorResponse(
        422,
        'VALIDATION_ERROR',
        'Some fields need your attention.',
        validation.fields,
      );
    }

    const record = await createInquiry(env.DB, validation.data, ipHash);

    await notifyInquiry(record, env).catch((error) => {
      console.error('[inquiry] notification failed', error);
    });

    return json({ success: true, data: { reference: record.reference } }, 201);
  } catch (error) {
    console.error('[inquiry] unexpected error', error);
    return errorResponse(500, 'INTERNAL_ERROR', 'The inquiry could not be processed.');
  }
};
