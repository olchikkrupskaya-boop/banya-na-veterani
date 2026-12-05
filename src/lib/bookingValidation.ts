/**
 * Booking form validation — pure functions with no DOM access and no content imports,
 * so they are easy to test and to reuse on a server later. Rules and texts are passed
 * in (see Booking.astro, which builds them from src/data/site.ts).
 */

export type BookingField = 'name' | 'phone' | 'date' | 'time' | 'guests';

/** Raw values as read from the form inputs. */
export type BookingValues = Record<BookingField, string>;

export type BookingErrors = Partial<Record<BookingField, string>>;

/** Validated, normalised data passed to submitBooking(). */
export interface BookingRequest {
  name: string;
  /** E.164, e.g. +380938293748 */
  phone: string;
  /** YYYY-MM-DD */
  date: string;
  /** HH:MM, 24h */
  time: string;
  guests?: number;
}

export interface BookingMessages {
  nameRequired: string;
  nameTooShort: string;
  phoneRequired: string;
  phoneInvalid: string;
  dateRequired: string;
  dateInPast: string;
  timeRequired: string;
  timeOutsideHours: string;
  guestsRange: string;
}

export interface BookingRules {
  /** Opening time, HH:MM */
  opens: string;
  /** Closing time, HH:MM */
  closes: string;
  maxGuests: number;
  messages: BookingMessages;
}

/**
 * Normalises a Ukrainian phone number to E.164 (+380XXXXXXXXX).
 * Accepts spaces, dashes, dots and brackets, and the 0XX XXX XX XX local form.
 * Returns null when the number is not a valid Ukrainian number.
 */
export function normalizeUaPhone(input: string): string | null {
  const trimmed = input.trim();
  if (!/^\+?[\d\s()\-.]+$/.test(trimmed)) return null;
  const digits = trimmed.replace(/\D/g, '');
  if (/^380\d{9}$/.test(digits)) return `+${digits}`;
  if (/^0\d{9}$/.test(digits)) return `+38${digits}`;
  return null;
}

/** Today's date in the visitor's time zone as YYYY-MM-DD (matches <input type="date">). */
export function localISODate(now: Date = new Date()): string {
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

const ISO_DATE = /^\d{4}-\d{2}-\d{2}$/;
const TIME = /^([01]\d|2[0-3]):[0-5]\d$/;

export function validateBooking(
  values: BookingValues,
  rules: BookingRules,
  today: string = localISODate(),
): { errors: BookingErrors; data?: BookingRequest } {
  const { messages: msg, opens, closes, maxGuests } = rules;
  const errors: BookingErrors = {};

  const name = values.name.trim().replace(/\s+/g, ' ');
  if (!name) errors.name = msg.nameRequired;
  else if (name.replace(/[^\p{L}]/gu, '').length < 2) errors.name = msg.nameTooShort;

  const rawPhone = values.phone.trim();
  const phone = rawPhone ? normalizeUaPhone(rawPhone) : null;
  if (!rawPhone) errors.phone = msg.phoneRequired;
  else if (!phone) errors.phone = msg.phoneInvalid;

  const date = values.date.trim();
  if (!date) errors.date = msg.dateRequired;
  // ISO strings compare correctly as text
  else if (!ISO_DATE.test(date) || date < today) errors.date = msg.dateInPast;

  const time = values.time.trim();
  if (!time) errors.time = msg.timeRequired;
  else if (!TIME.test(time) || time < opens || time > closes) {
    errors.time = msg.timeOutsideHours;
  }

  const rawGuests = values.guests.trim();
  let guests: number | undefined;
  if (rawGuests) {
    guests = Number(rawGuests);
    if (!Number.isInteger(guests) || guests < 1 || guests > maxGuests) {
      errors.guests = msg.guestsRange;
    }
  }

  if (Object.keys(errors).length > 0) return { errors };

  return {
    errors,
    data: { name, phone: phone as string, date, time, ...(guests ? { guests } : {}) },
  };
}
