import { fileName, isPublished, parentDir, parseMarkdown, readingMinutes } from './markdown';

const courseFiles = import.meta.glob('/src/content/courses/*/course.md', {
  query: '?raw',
  import: 'default',
  eager: true,
});
const lessonFiles = import.meta.glob(
  ['/src/content/courses/*/*.md', '!/src/content/courses/*/course.md'],
  { query: '?raw', import: 'default', eager: true },
);

const lessonsByCourse = {};

Object.entries(lessonFiles).forEach(([path, raw]) => {
  const { data, body } = parseMarkdown(raw);
  if (!isPublished(data)) return;
  const file = fileName(path);
  const courseSlug = parentDir(path);
  (lessonsByCourse[courseSlug] ??= []).push({
    slug: file.replace(/^\d+-/, ''),
    order: file,
    title: data.title ?? file,
    module: data.module ?? 'Lecciones',
    duration: data.duration ?? '',
    description: data.description ?? '',
    draft: Boolean(data.draft),
    body,
    minutes: readingMinutes(body),
  });
});

Object.values(lessonsByCourse).forEach((lessons) =>
  lessons.sort((a, b) => a.order.localeCompare(b.order)),
);

const courses = Object.entries(courseFiles)
  .map(([path, raw]) => {
    const { data, body } = parseMarkdown(raw);
    const slug = parentDir(path);
    return {
      slug,
      title: data.title ?? slug,
      level: data.level ?? 'Intermedio',
      duration: data.duration ?? '',
      description: data.description ?? '',
      topics: data.topics ?? [],
      status: data.status === 'disponible' ? 'disponible' : 'proximamente',
      order: data.order ?? 99,
      enrollUrl: data.enrollUrl ?? null,
      draft: Boolean(data.draft),
      body,
      lessons: lessonsByCourse[slug] ?? [],
    };
  })
  .filter(isPublished)
  .sort((a, b) => a.order - b.order);

export const getCourses = () => courses;

export const getCourse = (slug) => courses.find((course) => course.slug === slug);

export const groupByModule = (lessons) =>
  lessons.reduce((groups, lesson, index) => {
    const last = groups.at(-1);
    const entry = { ...lesson, number: index + 1 };
    if (last && last.module === lesson.module) last.lessons.push(entry);
    else groups.push({ module: lesson.module, lessons: [entry] });
    return groups;
  }, []);
