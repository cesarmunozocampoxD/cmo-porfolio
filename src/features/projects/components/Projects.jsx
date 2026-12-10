import { Box, Button, Card, Chip, Container, Grid, Stack, Typography } from '@mui/material';
import { GitHub, Launch, PictureAsPdf } from '@mui/icons-material';
import PageHeader from '../../../shared/components/ui/PageHeader';
import useDocumentTitle from '../../../shared/hooks/useDocumentTitle';
import profile from '../../../shared/constants/profile';

const Projects = () => {
  useDocumentTitle('Proyectos');
  return (
    <>
      <PageHeader
        eyebrow="Proyectos"
        title="Cosas que he construido"
        description="Una selección de proyectos personales y profesionales que reflejan mi experiencia técnica."
      />
      <Container maxWidth="lg" sx={{ py: { xs: 6, md: 8 } }}>
        <Grid container spacing={3}>
          {profile.projects.map((project, index) => (
            <Grid key={project.title} size={{ xs: 12, md: 4 }}>
              <Card sx={{ height: '100%', display: 'flex', flexDirection: 'column', p: { xs: 3, md: 3.5 } }}>
                <Stack direction="row" sx={{ justifyContent: 'space-between', alignItems: 'flex-start', mb: 3 }}>
                  <Typography
                    aria-hidden="true"
                    sx={{ fontFamily: (t) => t.typography.fontFamilySerif, fontStyle: 'italic', fontSize: '2.75rem', lineHeight: 1, color: 'primary.main' }}
                  >
                    {String(index + 1).padStart(2, '0')}
                  </Typography>
                  {project.isPrivate && <Chip label="Privado" size="small" variant="outlined" />}
                </Stack>
                <Typography variant="h4" component="h2">{project.title}</Typography>
                <Typography color="text.secondary" sx={{ mt: 1.5, mb: 3 }}>{project.desc}</Typography>
                <Stack direction="row" sx={{ flexWrap: 'wrap', gap: 0.75, mb: 3 }}>
                  {project.techStack.map((tech) => (
                    <Chip key={tech} label={tech} size="small" sx={{ bgcolor: 'background.subtle' }} />
                  ))}
                </Stack>
                <Box sx={{ mt: 'auto', display: 'flex', flexWrap: 'wrap', gap: 1 }}>
                  {project.demoLink && (
                    <Button variant="contained" size="small" startIcon={<Launch />} href={project.demoLink} target="_blank" rel="noreferrer">
                      Demo
                    </Button>
                  )}
                  {project.githubLink && !project.isPrivate && (
                    <Button variant="outlined" size="small" startIcon={<GitHub />} href={project.githubLink} target="_blank" rel="noreferrer">
                      Código
                    </Button>
                  )}
                  {project.pdfLink && (
                    <Button size="small" startIcon={<PictureAsPdf />} href={project.pdfLink} target="_blank" rel="noreferrer" sx={{ color: 'text.secondary' }}>
                      Documentación
                    </Button>
                  )}
                </Box>
              </Card>
            </Grid>
          ))}
        </Grid>
      </Container>
    </>
  );
};

export default Projects;
