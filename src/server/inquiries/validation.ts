import { isLocale } from '../../i18n/types';
import {
  experienceLevels,
  serviceTypes,
  type ExperienceLevel,
  type FieldErrors,
  type InquiryInput,
  type ServiceType,
  type ValidationResult,
} from './types';

const MAX_LENGTHS = {
  fullName: 120,
  email: 254,
  phone: 30,
  country: 80,
  comments: 2000,
  sourcePage: 300,
  plan: 40,
  activity: 80,
} as const;

function asRecord(value: unknown): Record<string, unknown> {
  return typeof value === 'object' && value !== null ? (value as Record<string, unknown>) : {};
}

function asString(value: unknown): string {
  return typeof value === 'string' ? value.trim() : '';
}

function asBoolean(value: unknown): boolean {
  return value === true || value === 'true' || value === 'on' || value === 1 || value === '1';
}

function asPositiveInteger(value: unknown, min: number, max: number): number | null {
  const raw = asString(value);
  if (!/^\d+$/.test(raw)) return null;
  const number = Number.parseInt(raw, 10);
  return number >= min && number <= max ? number : null;
}

function isIsoDate(value: string): boolean {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const date = new Date(`${value}T00:00:00.000Z`);
  return !Number.isNaN(date.getTime()) && date.toISOString().slice(0, 10) === value;
}

function isValidEmail(value: string): boolean {
  return value.length <= MAX_LENGTHS.email && /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value);
}

function isValidPhone(value: string): boolean {
  if (value.length > MAX_LENGTHS.phone) return false;
  if (!/^[+\d\s().-]+$/.test(value)) return false;
  const digits = value.replace(/\D/g, '');
  return digits.length >= 7 && digits.length <= 15;
}

function addRequired(errors: FieldErrors, field: string, value: string, maxLength?: number): boolean {
  if (!value) {
    errors[field] = 'required';
    return false;
  }
  if (maxLength && value.length > maxLength) {
    errors[field] = 'too_long';
    return false;
  }
  return true;
}

function validateDate(
  errors: FieldErrors,
  field: string,
  value: string,
  required = true,
): string | null {
  if (!value) {
    if (required) errors[field] = 'required';
    return null;
  }
  if (!isIsoDate(value)) {
    errors[field] = 'invalid_date';
    return null;
  }
  return value;
}

function validateStayDates(
  errors: FieldErrors,
  arrivalRaw: unknown,
  departureRaw: unknown,
): { arrivalDate: string; departureDate: string } | null {
  const arrivalDate = validateDate(errors, 'arrivalDate', asString(arrivalRaw));
  const departureDate = validateDate(errors, 'departureDate', asString(departureRaw));

  if (arrivalDate && departureDate && departureDate <= arrivalDate) {
    errors.departureDate = 'departure_after_arrival';
  }

  if (!arrivalDate || !departureDate) return null;
  return { arrivalDate, departureDate };
}

export function validateInquiry(payload: unknown): ValidationResult {
  const raw = asRecord(payload);
  const errors: FieldErrors = {};

  const serviceRaw = asString(raw.service);
  const service = (serviceTypes as readonly string[]).includes(serviceRaw)
    ? (serviceRaw as ServiceType)
    : null;
  if (!service) errors.service = 'invalid_service';

  const fullName = asString(raw.fullName);
  const email = asString(raw.email).toLowerCase();
  const phone = asString(raw.phone);
  const country = asString(raw.country);
  const comments = asString(raw.comments);
  const privacyAccepted = asBoolean(raw.privacyAccepted);

  addRequired(errors, 'fullName', fullName, MAX_LENGTHS.fullName);
  addRequired(errors, 'email', email, MAX_LENGTHS.email);
  addRequired(errors, 'phone', phone, MAX_LENGTHS.phone);
  if (country.length > MAX_LENGTHS.country) errors.country = 'too_long';
  if (comments.length > MAX_LENGTHS.comments) errors.comments = 'too_long';
  if (!privacyAccepted) errors.privacy = 'privacy_required';

  if (email && !isValidEmail(email)) errors.email = 'invalid_email';
  if (phone && !isValidPhone(phone)) errors.phone = 'invalid_phone';

  const localeRaw = asString(raw.locale);
  const locale = isLocale(localeRaw) ? localeRaw : 'es';

  const sourcePageRaw = asString(raw.sourcePage);
  const sourcePage =
    sourcePageRaw && sourcePageRaw.length <= MAX_LENGTHS.sourcePage && sourcePageRaw.startsWith('/')
      ? sourcePageRaw
      : undefined;

  let details: InquiryInput['details'] | null = null;

  if (service === 'accommodation') {
    const accommodationTypeRaw = asString(raw.accommodationType);
    const accommodationType =
      accommodationTypeRaw === 'private' || accommodationTypeRaw === 'shared'
        ? accommodationTypeRaw
        : null;
    if (!accommodationType) errors.accommodationType = 'required';

    const dates = validateStayDates(errors, raw.arrivalDate, raw.departureDate);
    const guests = asPositiveInteger(raw.guests, 1, 20);
    if (guests === null) errors.guests = 'guests_min';

    if (accommodationType && dates && guests !== null) {
      details = { accommodationType, ...dates, guests };
    }
  }

  if (service === 'camping') {
    const dates = validateStayDates(errors, raw.arrivalDate, raw.departureDate);
    const guests = asPositiveInteger(raw.guests, 1, 20);
    if (guests === null) errors.guests = 'guests_min';

    if (dates && guests !== null) {
      details = { ...dates, guests, ownEquipment: asBoolean(raw.ownEquipment) };
    }
  }

  if (service === 'climbing') {
    const visitDate = validateDate(errors, 'visitDate', asString(raw.visitDate));
    const visitors = asPositiveInteger(raw.visitors, 1, 50);
    if (visitors === null) errors.visitors = 'participants_min';

    const experienceRaw = asString(raw.experience);
    const experience = (experienceLevels as readonly string[]).includes(experienceRaw)
      ? (experienceRaw as ExperienceLevel)
      : undefined;
    if (experienceRaw && !experience) errors.experience = 'invalid_option';

    const plan = asString(raw.plan);
    if (plan && !/^[a-z0-9-]{1,40}$/.test(plan)) errors.plan = 'invalid_option';

    if (visitDate && visitors !== null) {
      details = { visitDate, visitors, experience, plan: plan || undefined };
    }
  }

  if (service === 'adventure') {
    const activity = asString(raw.activity);
    if (!addRequired(errors, 'activity', activity, MAX_LENGTHS.activity)) {
      // El error ya quedó registrado.
    } else if (!/^[a-z0-9-]{1,80}$/.test(activity)) {
      errors.activity = 'invalid_option';
    }

    const preferredDate = validateDate(errors, 'preferredDate', asString(raw.preferredDate));
    const participants = asPositiveInteger(raw.participants, 1, 50);
    if (participants === null) errors.participants = 'participants_min';

    const experienceRaw = asString(raw.experience);
    const experience = (experienceLevels as readonly string[]).includes(experienceRaw)
      ? (experienceRaw as ExperienceLevel)
      : undefined;
    if (experienceRaw && !experience) errors.experience = 'invalid_option';

    if (activity && preferredDate && participants !== null) {
      details = { activity, preferredDate, participants, experience };
    }
  }

  if (Object.keys(errors).length > 0 || !service || !details) {
    return { ok: false, fields: errors };
  }

  return {
    ok: true,
    data: {
      service,
      details,
      fullName,
      email,
      phone,
      country: country || undefined,
      comments: comments || undefined,
      locale,
      sourcePage,
      privacyAccepted,
    },
  };
}
