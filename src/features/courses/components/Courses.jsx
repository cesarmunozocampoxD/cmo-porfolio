import { Container, Grid } from '@mui/material';
import PageHeader from '../../../shared/components/ui/PageHeader';
import useDocumentTitle from '../../../shared/hooks/useDocumentTitle';
import { getCourses } from '../../../shared/lib/courses';
import CourseCard from './CourseCard';

const Courses = () => {
  useDocumentTitle('Cursos');
  const courses = getCourses();

  return (
    <>
      <PageHeader
        eyebrow="Cursos"
        title="Aprende desde la experiencia"
        description="Cursos prácticos de desarrollo, arquitectura de software e inteligencia artificial, con lecciones que puedes leer aquí mismo."
      />
      <Container maxWidth="lg" sx={{ py: { xs: 6, md: 8 } }}>
        <Grid container spacing={3}>
          {courses.map((course, index) => (
            <Grid key={course.slug} size={{ xs: 12, sm: 6, md: 4 }}>
              <CourseCard course={course} index={index} />
            </Grid>
          ))}
        </Grid>
      </Container>
    </>
  );
};

export default Courses;
