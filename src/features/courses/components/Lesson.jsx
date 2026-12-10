import { Link as RouterLink, useParams } from 'react-router-dom';
import { Box, Button, Container, Divider, Link, Stack, Typography } from '@mui/material';
import ArrowBack from '@mui/icons-material/ArrowBack';
import ArrowForward from '@mui/icons-material/ArrowForward';
import Markdown from '../../../shared/components/ui/Markdown';
import NotFound from '../../../shared/components/layout/NotFound';
import useDocumentTitle from '../../../shared/hooks/useDocumentTitle';
import { getCourse } from '../../../shared/lib/courses';
import { enrollProps } from '../utils';
import Syllabus from './Syllabus';

const Lesson = () => {
  const { courseSlug, lessonSlug } = useParams();
  const course = getCourse(courseSlug);
  const index = course ? course.lessons.findIndex((l) => l.slug === lessonSlug) : -1;
  const lesson = course?.lessons[index];
  useDocumentTitle(lesson ? `${lesson.title} · ${course.title}` : undefined);

  if (!lesson) {
    return <NotFound title="No encontré esa lección" description="Vuelve al catálogo de cursos para encontrarla." />;
  }

  const prev = course.lessons[index - 1];
  const next = course.lessons[index + 1];
  const toLesson = (l) => `/cursos/${course.slug}/${l.slug}`;

  return (
    <Container maxWidth="lg" sx={{ py: { xs: 4, md: 8 } }}>
      <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: '280px 1fr' }, gap: { xs: 6, md: 8 } }}>
        <Box component="aside" sx={{ order: { xs: 2, md: 1 } }}>
          <Box sx={{ position: { md: 'sticky' }, top: { md: 100 } }}>
            <Link
              component={RouterLink}
              to={`/cursos/${course.slug}`}
              sx={{ display: 'block', mb: 3, color: 'text.primary', fontFamily: (t) => t.typography.fontFamilySerif, fontSize: '1.3rem', lineHeight: 1.3 }}
            >
              {course.title}
            </Link>
            <Syllabus course={course} activeSlug={lesson.slug} dense />
            <Button {...enrollProps(course)} variant="outlined" fullWidth sx={{ mt: 4 }}>
              ¿Dudas? Escríbeme
            </Button>
          </Box>
        </Box>

        <Box component="article" sx={{ order: { xs: 1, md: 2 }, minWidth: 0, maxWidth: 760 }}>
          <Typography variant="overline" component="p" color="primary">
            Lección {index + 1} de {course.lessons.length} · {lesson.module}
          </Typography>
          <Typography variant="h1" sx={{ fontSize: 'clamp(2.2rem, 4.5vw, 3.25rem)', mt: 1.5 }}>
            {lesson.title}
          </Typography>
          <Typography variant="caption" color="text.secondary" sx={{ display: 'block', mt: 2 }}>
            {lesson.duration || `${lesson.minutes} min de lectura`}
            {lesson.draft && ' · borrador (solo visible en desarrollo)'}
          </Typography>

          <Divider sx={{ my: { xs: 4, md: 5 } }} />

          <Markdown>{lesson.body}</Markdown>

          <Divider sx={{ mt: 8, mb: 4 }} />

          <Stack direction="row" sx={{ justifyContent: 'space-between', gap: 2 }}>
            {prev ? (
              <Button component={RouterLink} to={toLesson(prev)} startIcon={<ArrowBack />} sx={{ color: 'text.secondary', textAlign: 'left' }}>
                {prev.title}
              </Button>
            ) : <span />}
            {next ? (
              <Button component={RouterLink} to={toLesson(next)} variant="contained" endIcon={<ArrowForward />} sx={{ textAlign: 'left' }}>
                {next.title}
              </Button>
            ) : (
              <Button component={RouterLink} to={`/cursos/${course.slug}`} variant="contained">
                Terminar: volver al curso
              </Button>
            )}
          </Stack>
        </Box>
      </Box>
    </Container>
  );
};

export default Lesson;
