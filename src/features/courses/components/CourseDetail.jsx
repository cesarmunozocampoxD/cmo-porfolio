import { Link as RouterLink, useParams } from 'react-router-dom';
import { Box, Button, Chip, Container, Grid, Stack, Typography } from '@mui/material';
import ArrowBack from '@mui/icons-material/ArrowBack';
import ArrowForward from '@mui/icons-material/ArrowForward';
import Markdown from '../../../shared/components/ui/Markdown';
import NotFound from '../../../shared/components/layout/NotFound';
import useDocumentTitle from '../../../shared/hooks/useDocumentTitle';
import { getCourse } from '../../../shared/lib/courses';
import { enrollProps, STATUS_LABEL } from '../utils';
import Syllabus from './Syllabus';

const Fact = ({ label, value }) => (
  <div>
    <Typography variant="overline" component="p" color="text.secondary">{label}</Typography>
    <Typography variant="h5" component="p">{value}</Typography>
  </div>
);

const CourseDetail = () => {
  const { courseSlug } = useParams();
  const course = getCourse(courseSlug);
  useDocumentTitle(course?.title);

  if (!course) {
    return <NotFound title="No encontré ese curso" description="Revisa el catálogo completo de cursos." />;
  }

  const firstLesson = course.lessons[0];
  const available = course.status === 'disponible';

  return (
    <>
      <Box component="header" sx={{ borderBottom: '1px solid', borderColor: 'divider' }}>
        <Container maxWidth="lg" sx={{ pt: { xs: 4, md: 8 }, pb: { xs: 5, md: 8 } }}>
          <Button component={RouterLink} to="/cursos" startIcon={<ArrowBack />} sx={{ ml: -1.5, mb: 4, color: 'text.secondary' }}>
            Cursos
          </Button>
          <Stack direction="row" spacing={1} sx={{ mb: 2 }}>
            <Chip label={STATUS_LABEL[course.status]} size="small" color={available ? 'primary' : 'default'} variant={available ? 'filled' : 'outlined'} />
            {course.draft && <Chip label="Borrador" size="small" variant="outlined" />}
          </Stack>
          <Typography variant="h1" sx={{ maxWidth: 860 }}>{course.title}</Typography>
          <Typography color="text.secondary" sx={{ mt: 3, maxWidth: 680, fontSize: '1.2rem' }}>
            {course.description}
          </Typography>

          <Stack direction="row" sx={{ mt: 5, gap: { xs: 4, md: 6 }, flexWrap: 'wrap' }}>
            <Fact label="Nivel" value={course.level} />
            {course.duration && <Fact label="Duración" value={course.duration} />}
            <Fact label="Lecciones" value={course.lessons.length || '—'} />
          </Stack>

          <Stack direction={{ xs: 'column', sm: 'row' }} spacing={1.5} sx={{ mt: 5 }}>
            {firstLesson && (
              <Button
                component={RouterLink}
                to={`/cursos/${course.slug}/${firstLesson.slug}`}
                variant="contained"
                size="large"
                endIcon={<ArrowForward />}
              >
                Empezar el curso
              </Button>
            )}
            <Button {...enrollProps(course)} variant={firstLesson ? 'outlined' : 'contained'} size="large">
              {available ? 'Quiero inscribirme' : 'Avísame cuando esté listo'}
            </Button>
          </Stack>
        </Container>
      </Box>

      <Container maxWidth="lg" sx={{ py: { xs: 6, md: 10 } }}>
        <Grid container spacing={{ xs: 6, md: 8 }}>
          <Grid size={{ xs: 12, md: 7 }}>
            {course.body.trim() && <Markdown>{course.body}</Markdown>}
            {course.topics.length > 0 && (
              <Box sx={{ mt: 5 }}>
                <Typography variant="overline" component="p" color="text.secondary" sx={{ mb: 1.5 }}>Temas</Typography>
                <Stack direction="row" sx={{ flexWrap: 'wrap', gap: 1 }}>
                  {course.topics.map((topic) => (
                    <Chip key={topic} label={topic} variant="outlined" />
                  ))}
                </Stack>
              </Box>
            )}
          </Grid>
          <Grid size={{ xs: 12, md: 5 }}>
            <Box
              sx={{
                position: { md: 'sticky' },
                top: { md: 100 },
                p: { xs: 3, md: 4 },
                borderRadius: 4,
                border: '1px solid',
                borderColor: 'divider',
                bgcolor: 'background.paper',
              }}
            >
              <Typography variant="h4" component="h2" sx={{ mb: 3 }}>Temario</Typography>
              <Syllabus course={course} />
            </Box>
          </Grid>
        </Grid>
      </Container>
    </>
  );
};

export default CourseDetail;
