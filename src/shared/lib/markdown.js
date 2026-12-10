import { parse } from 'yaml';

const FRONTMATTER = /^---\r?\n([\s\S]*?)\r?\n---\r?\n?/;

export const parseMarkdown = (raw) => {
  const match = raw.match(FRONTMATTER);
  if (!match) return { data: {}, body: raw };
  return { data: parse(match[1]) ?? {}, body: raw.slice(match[0].length) };
};

// Drafts are visible while writing (npm run dev) but never reach the published build.
export const isPublished = (data) => !(import.meta.env.PROD && data.draft);

export const readingMinutes = (text) =>
  Math.max(1, Math.round(text.trim().split(/\s+/).length / 220));

export const fileName = (path) => path.split('/').pop().replace(/\.md$/, '');

export const parentDir = (path) => path.split('/').at(-2);

const dateFormatter = new Intl.DateTimeFormat('es-MX', {
  day: 'numeric',
  month: 'short',
  year: 'numeric',
  timeZone: 'UTC',
});

export const formatDate = (isoDate) => {
  const date = new Date(isoDate);
  return Number.isNaN(date.getTime()) ? '' : dateFormatter.format(date);
};
