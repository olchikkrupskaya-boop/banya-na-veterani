/**
 * Booking requests → Telegram. Netlify Function served at POST /api/booking.
 *
 * Needs two environment variables in Netlify (Site configuration → Environment variables):
 *   TELEGRAM_BOT_TOKEN  the bot token from @BotFather (secret: never put it in site code)
 *   TELEGRAM_CHAT_ID    the chat that receives bookings (your user id or a group id)
 *
 * The data is validated again here with the same rules as the form, so nothing malformed
 * reaches Telegram even if someone posts to this URL directly.
 */
import {
  validateBooking,
  type BookingMessages,
  type BookingRequest,
  type BookingValues,
} from '../../src/lib/bookingValidation.ts';
import { facts, openingHours } from '../../src/data/rules.ts';

declare const Netlify: { env: { get(name: string): string | undefined } };

export const config = { path: '/api/booking' };

const MAX_BODY_BYTES = 4096;
const MAX_NAME_LENGTH = 80;

// The server only needs to know *which* fields failed; the form shows its own texts.
const fieldCodes: BookingMessages = {
  nameRequired: 'name',
  nameTooShort: 'name',
  phoneRequired: 'phone',
  phoneInvalid: 'phone',
  dateRequired: 'date',
  dateInPast: 'date',
  timeRequired: 'time',
  timeOutsideHours: 'time',
  guestsRange: 'guests',
};

const rules = { ...openingHours, maxGuests: facts.maxGuests, messages: fieldCodes };

const json = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), {
    status,
    headers: { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' },
  });

const text = (value: unknown): string => (typeof value === 'string' ? value.slice(0, 200) : '');

/** Today in Kyiv (the server runs in UTC), so «date in the past» matches local time. */
const kyivToday = () =>
  new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/Kyiv' }).format(new Date());

const escapeHtml = (value: string) =>
  value.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

export function formatMessage(data: BookingRequest): string {
  const [y, m, d] = data.date.split('-');
  const weekday = new Date(`${data.date}T12:00:00Z`).toLocaleDateString('uk-UA', {
    weekday: 'long',
    timeZone: 'UTC',
  });
  return [
    '🔔 <b>Нова заявка на бронювання</b>',
    '',
    `<b>Ім'я:</b> ${escapeHtml(data.name)}`,
    `<b>Телефон:</b> ${data.phone}`,
    `<b>Дата:</b> ${d}.${m}.${y} (${weekday})`,
    `<b>Час:</b> ${data.time}`,
    `<b>Гостей:</b> ${data.guests ?? 'не вказано'}`,
  ].join('\n');
}

export default async (req: Request): Promise<Response> => {
  if (req.method !== 'POST') {
    return json({ error: 'method-not-allowed' }, 405);
  }

  const token = Netlify.env.get('TELEGRAM_BOT_TOKEN');
  const chatId = Netlify.env.get('TELEGRAM_CHAT_ID');
  if (!token || !chatId) {
    console.error('[booking] TELEGRAM_BOT_TOKEN or TELEGRAM_CHAT_ID is not set');
    return json({ error: 'not-configured' }, 500);
  }

  const raw = await req.text();
  if (raw.length > MAX_BODY_BYTES) return json({ error: 'too-large' }, 413);

  let body: Record<string, unknown>;
  try {
    const parsed: unknown = JSON.parse(raw);
    if (typeof parsed !== 'object' || parsed === null || Array.isArray(parsed)) throw new Error();
    body = parsed as Record<string, unknown>;
  } catch {
    return json({ error: 'invalid-json' }, 400);
  }

  // Honeypot: the hidden «website» field is empty for people and filled by most bots.
  // Answer "ok" so the bot doesn't retry, but send nothing.
  if (text(body.website)) return json({ ok: true });

  const values: BookingValues = {
    name: text(body.name),
    phone: text(body.phone),
    date: text(body.date),
    time: text(body.time),
    guests: body.guests === undefined || body.guests === null ? '' : String(body.guests).slice(0, 4),
  };

  const { errors, data } = validateBooking(values, rules, kyivToday());
  if (!data || data.name.length > MAX_NAME_LENGTH) {
    const fields = Object.values(errors);
    if (data) fields.push('name');
    return json({ error: 'invalid', fields }, 400);
  }

  try {
    const response = await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        chat_id: chatId,
        text: formatMessage(data),
        parse_mode: 'HTML',
        link_preview_options: { is_disabled: true },
      }),
      signal: AbortSignal.timeout(10_000),
    });
    if (!response.ok) {
      // Telegram's description says what is wrong (bad token, bot not started, wrong chat id)
      console.error('[booking] Telegram error', response.status, await response.text());
      return json({ error: 'delivery-failed' }, 502);
    }
  } catch (error) {
    console.error('[booking] Telegram request failed', error);
    return json({ error: 'delivery-failed' }, 502);
  }

  return json({ ok: true });
};
