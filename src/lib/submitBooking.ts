import type { BookingRequest } from './bookingValidation';

/**
 * Sends a booking request. This is the ONLY place the form talks to the outside world.
 *
 * ┌──────────────────────────────────────────────────────────────────────────────┐
 * │ MOCK IMPLEMENTATION — there is no backend yet.                                │
 * │ Replace the body of this function with a real integration, for example:      │
 * │   • an email service (Formspree, EmailJS, Resend via a serverless function),  │
 * │   • a Telegram bot (via your own serverless endpoint: never put the bot      │
 * │     token in client code),                                                   │
 * │   • your own API.                                                             │
 * │ Contract for callers: resolve when the request was accepted, throw (reject)   │
 * │ on any failure. The form handles both states.                                │
 * └──────────────────────────────────────────────────────────────────────────────┘
 */
export async function submitBooking(data: BookingRequest): Promise<void> {
  // --- MOCK START ---
  await new Promise((resolve) => setTimeout(resolve, 900));

  // Add ?mock-booking-error to the page URL to preview the error state.
  if (new URLSearchParams(window.location.search).has('mock-booking-error')) {
    throw new Error('Mock booking failure');
  }

  console.info('[submitBooking:mock] request accepted', data);
  // --- MOCK END ---
}
