import { Box, Container } from '@mui/material';
import PageHeader from '../../../shared/components/ui/PageHeader';
import SectionHeading from '../../../shared/components/ui/SectionHeading';
import useDocumentTitle from '../../../shared/hooks/useDocumentTitle';
import profile from '../../../shared/constants/profile';
import ProjectGrid from './ProjectGrid';
import WorkHistory from './WorkHistory';

const Work = () => {
  useDocumentTitle('Trabajo');
  return (
    <>
      <PageHeader
        eyebrow="Trabajo"
        title="Lo que he construido y dónde"
        description="Proyectos personales y profesionales, y las empresas en las que he desarrollado mi carrera."
      />
      <Container component="section" id="proyectos" maxWidth="lg" sx={{ py: { xs: 6, md: 8 } }}>
        <SectionHeading eyebrow="Proyectos" title="Cosas que he construido" />
        <ProjectGrid projects={profile.projects} />
      </Container>
      <Box
        component="section"
        id="historia-laboral"
        sx={{ bgcolor: 'background.paper', borderTop: '1px solid', borderColor: 'divider' }}
      >
        <Container maxWidth="lg" sx={{ py: { xs: 6, md: 8 } }}>
          <SectionHeading eyebrow="Historia laboral" title="Empresas donde he trabajado" />
          <WorkHistory items={profile.experience} />
        </Container>
      </Box>
    </>
  );
};

export default Work;
