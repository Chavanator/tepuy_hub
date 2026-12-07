import type { Locale } from '../../i18n/types';

export const serviceTypes = ['accommodation', 'camping', 'climbing', 'adventure'] as const;
export type ServiceType = (typeof serviceTypes)[number];

export const experienceLevels = ['beginner', 'intermediate', 'advanced'] as const;
export type ExperienceLevel = (typeof experienceLevels)[number];

export interface AccommodationDetails {
  accommodationType: 'private' | 'shared';
  arrivalDate: string;
  departureDate: string;
  guests: number;
}

export interface CampingDetails {
  arrivalDate: string;
  departureDate: string;
  guests: number;
  ownEquipment: boolean;
}

export interface ClimbingDetails {
  visitDate: string;
  visitors: number;
  experience?: ExperienceLevel;
  plan?: string;
}

export interface AdventureDetails {
  activity: string;
  preferredDate: string;
  participants: number;
  experience?: ExperienceLevel;
}

export type InquiryDetails =
  | AccommodationDetails
  | CampingDetails
  | ClimbingDetails
  | AdventureDetails;

export interface InquiryInput {
  service: ServiceType;
  details: InquiryDetails;
  fullName: string;
  email: string;
  phone: string;
  country?: string;
  comments?: string;
  locale: Locale;
  sourcePage?: string;
  privacyAccepted: boolean;
  website?: string;
}

export interface ValidatedInquiry extends Omit<InquiryInput, 'website'> {
  ipHash: string;
  reference: string;
  userAgent?: string;
}

export interface InquiryRecord {
  id: string;
  reference: string;
  service: ServiceType;
  detailsJson: string;
  fullName: string;
  email: string;
  phone: string;
  country: string | null;
  comments: string | null;
  locale: Locale;
  sourcePage: string | null;
  ipHash: string;
  createdAt: string;
}

export type FieldErrors = Record<string, string>;

export interface ValidationSuccess {
  ok: true;
  data: InquiryInput;
}

export interface ValidationFailure {
  ok: false;
  fields: FieldErrors;
}

export type ValidationResult = ValidationSuccess | ValidationFailure;

/* Tipos mínimos de Cloudflare D1 (evitamos añadir un paquete de tipos). */
export interface D1Result<T = unknown> {
  success: boolean;
  results?: T[];
  meta?: { changes?: number };
}

export interface D1PreparedStatement {
  bind(...values: unknown[]): D1PreparedStatement;
  first<T = unknown>(): Promise<T | null>;
  run(): Promise<D1Result>;
}

export interface D1Database {
  prepare(query: string): D1PreparedStatement;
}

export interface InquiryEnv {
  DB: D1Database;
  INQUIRY_RATE_LIMIT_SALT?: string;
  INQUIRY_WEBHOOK_URL?: string;
}

export interface AppRuntime {
  env: InquiryEnv;
}
