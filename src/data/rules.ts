/**
 * Business rules shared by the page (src/data/site.ts) and the booking server function
 * (netlify/functions/booking.mts). Kept free of image imports so the function can bundle it.
 */

/* Key numbers (edit here; the page texts are built from them) */
export const facts = {
  /** Price of one hour, UAH */
  hourlyRate: 800,
  /** Minimum booking, hours (keep the «3 години» / «від 3 годин» texts in site.ts in sync) */
  minHours: 3,
  /** House capacity; also the upper limit of the booking form's guest field */
  maxGuests: 6,
} as const;

/** Opening hours, 24h HH:MM, every day. Used by the contacts section, structured data and
 *  the booking form's time limits (in the browser and on the server). */
export const openingHours = {
  opens: '10:00',
  closes: '23:00',
} as const;
