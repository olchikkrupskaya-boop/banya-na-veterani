import type { BookingRequest } from './bookingValidation';

/** Server endpoint: netlify/functions/booking.mts (forwards the request to Telegram). */
const ENDPOINT = '/api/booking';

/**
 * Sends a booking request. This is the ONLY place the form talks to the outside world.
 * Resolves when the server accepted the request; throws on any failure (network, timeout,
 * validation, Telegram delivery), and the form then shows the error with the phone number.
 *
 * `honeypot` is the value of the hidden anti-spam field (empty for real visitors).
 */
export async function submitBooking(
  data: BookingRequest,
  { honeypot = '' }: { honeypot?: string } = {},
): Promise<void> {
  const response = await fetch(ENDPOINT, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ ...data, website: honeypot }),
    signal: AbortSignal.timeout(15_000),
  });

  if (!response.ok) {
    throw new Error(`Booking request failed with status ${response.status}`);
  }
}
