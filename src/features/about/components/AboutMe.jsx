import { Link as RouterLink } from 'react-router-dom';
import { Box, Button, Chip, Container, Stack, Typography } from '@mui/material';
import { Email, GitHub, LinkedIn, PictureAsPdf } from '@mui/icons-material';
import useDocumentTitle from '../../../shared/hooks/useDocumentTitle';
import profile from '../../../shared/constants/profile';

const { personalInfo, experience, education, skills, contact } = profile;

const Timeline = ({ items, detailKey }) => (
  <Box component="ol" sx={{ listStyle: 'none', p: 0, m: 0 }}>
    {items.map((item) => (
      <Box
        component="li"
        key={`${item.title}-${item.period}`}
        sx={{
          display: 'grid',
          gridTemplateColumns: { xs: '1fr', md: '220px 1fr' },
          gap: { xs: 1, md: 4 },
          py: 4,
          borderTop: '1px solid',
          borderColor: 'divider',
        }}
      >
        <Typography variant="overline" component="p" color="text.secondary" sx={{ pt: { md: 0.5 } }}>
          {item.period}
        </Typography>
        <div>
          <Typography variant="h4" component="h3">{item.title}</Typography>
          <Typography color="primary" sx={{ fontWeight: 500, mt: 0.5 }}>{item.institution}</Typography>
          <Typography color="text.secondary" sx={{ mt: 1.5, maxWidth: 640 }}>
            {item[detailKey] ?? item.description}
          </Typography>
        </div>
      </Box>
    ))}
  </Box>
);

const AboutMe = () => {
  useDocumentTitle('Sobre mí');
  return (
    <>
      <Box component="header" sx={{ borderBottom: '1px solid', borderColor: 'divider' }}>
        <Container maxWidth="lg" sx={{ py: { xs: 6, md: 12 } }}>
          <Typography variant="overline" component="p" color="primary" sx={{ mb: 2 }}>
            Una autobiografía profesional
          </Typography>
          <Typography variant="h1" sx={{ fontSize: 'clamp(2.75rem, 7vw, 5.75rem)' }}>{personalInfo.name}</Typography>
          <Typography
            sx={{ mt: 3, maxWidth: 720, fontFamily: (t) => t.typography.fontFamilySerif, fontSize: { xs: '1.3rem', md: '1.6rem' }, lineHeight: 1.45, color: 'text.secondary' }}
          >
            Una historia de curiosidad, aprendizaje constante y una carrera que evolucionó desde la
            creación de sitios web hasta el diseño de servicios para la nube.
          </Typography>
        </Container>
      </Box>

      <Container maxWidth="md" sx={{ py: { xs: 6, md: 10 } }}>
        <Typography variant="overline" component="p" color="text.secondary">Mi historia</Typography>
        <Typography variant="h2" sx={{ mt: 1, mb: 5 }}>Cómo aprendí a crear soluciones</Typography>

        <Box sx={{ fontFamily: (t) => t.typography.fontFamilySerif, fontSize: { xs: '1.15rem', md: '1.25rem' }, lineHeight: 1.75 }}>
          {personalInfo.biography.map((paragraph, index) => (
            <Box
              component="p"
              key={paragraph}
              sx={{
                my: 3,
                ...(index === 0 && {
                  '&::first-letter': { float: 'left', fontSize: '4.2em', lineHeight: 0.85, pr: 1.25, pt: 0.75, color: 'primary.main' },
                }),
              }}
            >
              {paragraph}
            </Box>
          ))}
        </Box>

        <Box
          component="blockquote"
          sx={{ mx: 0, my: 8, pl: { xs: 3, md: 4 }, borderLeft: '3px solid', borderColor: 'primary.main' }}
        >
          <Typography sx={{ fontFamily: (t) => t.typography.fontFamilySerif, fontStyle: 'italic', fontSize: { xs: '1.5rem', md: '1.9rem' }, lineHeight: 1.4 }}>
            “Java ha sido uno de los pilares más sólidos de mi carrera. Python y la infraestructura
            como código están ampliando mi manera de diseñar servicios y pensar en la nube.”
          </Typography>
        </Box>

        <Typography sx={{ fontFamily: (t) => t.typography.fontFamilySerif, fontSize: { xs: '1.15rem', md: '1.25rem' }, lineHeight: 1.75, '& a': { color: 'primary.main' } }}>
          En el siguiente capítulo de mi historia quiero continuar creciendo hacia la arquitectura de
          software mientras comparto lo que he aprendido mediante{' '}
          <RouterLink to="/blog">artículos</RouterLink> y <RouterLink to="/cursos">cursos</RouterLink>.
          También busco ofrecer consultoría técnica y desarrollar proyectos independientes en los que
          pueda reunir mi experiencia, perspectiva de nube y enfoque colaborativo.
        </Typography>
      </Container>

      <Box sx={{ bgcolor: 'background.paper', borderBlock: '1px solid', borderColor: 'divider' }}>
        <Container maxWidth="lg" sx={{ py: { xs: 8, md: 12 } }}>
          <Typography variant="overline" component="p" color="primary">Trayectoria</Typography>
          <Typography variant="h2" sx={{ mt: 1, mb: 5 }}>Experiencia</Typography>
          <Timeline items={experience} detailKey="autobiography" />

          <Typography variant="h2" sx={{ mt: { xs: 8, md: 10 }, mb: 5 }}>Formación</Typography>
          <Timeline items={education} detailKey="description" />

          <Typography variant="h2" sx={{ mt: { xs: 8, md: 10 }, mb: 4 }}>Herramientas</Typography>
          <Stack direction="row" sx={{ flexWrap: 'wrap', gap: 1 }}>
            {skills.map((skill) => (
              <Chip key={skill} label={skill} variant="outlined" />
            ))}
          </Stack>
        </Container>
      </Box>

      <Container maxWidth="md" sx={{ py: { xs: 8, md: 12 }, textAlign: 'center' }}>
        <Typography variant="h2">Sigamos conversando</Typography>
        <Stack direction="row" sx={{ justifyContent: 'center', flexWrap: 'wrap', gap: 1.5, mt: 4 }}>
          <Button component={RouterLink} to="/contacto" variant="contained" startIcon={<Email />}>
            Escríbeme
          </Button>
          <Button variant="outlined" startIcon={<LinkedIn />} href={contact.social.linkedin} target="_blank" rel="noreferrer">
            LinkedIn
          </Button>
          <Button variant="outlined" startIcon={<GitHub />} href={contact.social.github} target="_blank" rel="noreferrer">
            GitHub
          </Button>
          <Button startIcon={<PictureAsPdf />} href={contact.cvPdf} target="_blank" rel="noreferrer" sx={{ color: 'text.secondary' }}>
            Ver mi CV
          </Button>
        </Stack>
      </Container>
    </>
  );
};

export default AboutMe;
