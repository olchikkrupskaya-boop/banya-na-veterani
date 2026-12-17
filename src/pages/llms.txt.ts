/**
 * /llms.txt: a plain-text summary of the business for AI assistants and LLM crawlers
 * (format: https://llmstxt.org). Built from src/data/site.ts at build time, so prices,
 * hours and contacts always match the page.
 */
import type { APIRoute } from 'astro';
import {
  business,
  contacts,
  facts,
  hero,
  leadTimeNote,
  overview,
  pricing,
  sessions,
} from '../data/site';

/** Non-breaking spaces are for page layout only; plain text reads better with normal ones. */
const plain = (text: string) => text.replace(/ /g, ' ');

export const GET: APIRoute = ({ site }) => {
  const url = site?.href ?? '/';

  const lines = [
    `# ${business.name}`,
    '',
    `> ${plain(hero.subtitleWithCity)}. Баня на дровах у заміському будинку: ${facts.hourlyRate} грн/год, від ${facts.minHours} годин, до ${facts.maxGuests} гостей. Паріння дубовими віниками, холодний басейн, BBQ-зона.`,
    '',
    '## Основне',
    '',
    `- Сайт: ${url}`,
    `- Адреса: ${contacts.address.display}, ${business.city}, Одеська область, Україна`,
    `- Карта: ${contacts.map.href}`,
    `- Телефон: ${business.phone.display}`,
    `- Час роботи: щодня ${contacts.hours.display}`,
    `- Бронювання: за телефоном або через форму на сайті (${url}#booking). ${plain(leadTimeNote)}.`,
    '',
    '## Баня',
    '',
    `- ${overview.description.join(' ').replace(/\s+- /, ' — ')}`,
    `- ${overview.amenitiesLabel} ${overview.amenities.charAt(0).toLowerCase()}${overview.amenities.slice(1)}`,
    ...overview.benefits.map((benefit) => `- ${benefit.title}: ${benefit.text}`),
    '',
    '## Паріння віниками',
    '',
    ...sessions.paragraphs.map((paragraph) => `- ${paragraph}`),
    `- Один захід: ${sessions.steps
      .map((step) => `${step.title.toLowerCase()}${step.meta ? ` ${step.meta}` : ''}`)
      .join(', ')}.`,
    `- Варіанти: ${sessions.options.join(', ')}.`,
    '',
    '## Ціни',
    '',
    `- ${pricing.summary.label}: ${pricing.summary.duration}, ${pricing.summary.total}`,
    ...pricing.table.rows.map((row) => `- ${plain(row.service)}: ${row.price}`),
    `- ${pricing.note.map((part) => part.text).join('')}`,
    '',
  ];

  return new Response(lines.join('\n'), {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
};
