import { fileName, isPublished, parseMarkdown, readingMinutes } from './markdown';

const files = import.meta.glob('/src/content/blog/*.md', {
  query: '?raw',
  import: 'default',
  eager: true,
});

const posts = Object.entries(files)
  .map(([path, raw]) => {
    const { data, body } = parseMarkdown(raw);
    const slug = data.slug ?? fileName(path).replace(/^\d{4}-\d{2}-\d{2}-/, '');
    return {
      slug,
      title: data.title ?? slug,
      date: String(data.date ?? ''),
      description: data.description ?? '',
      tags: data.tags ?? [],
      draft: Boolean(data.draft),
      body,
      minutes: readingMinutes(body),
    };
  })
  .filter(isPublished)
  .sort((a, b) => b.date.localeCompare(a.date));

export const getPosts = () => posts;

export const getPost = (slug) => posts.find((post) => post.slug === slug);

export const getTags = () => [...new Set(posts.flatMap((post) => post.tags))].sort();
