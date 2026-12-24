import { Link as RouterLink } from 'react-router-dom';
import { Box, Button, Chip, Container, Grid, Stack, Typography } from '@mui/material';
import ArrowForward from '@mui/icons-material/ArrowForward';
import Launch from '@mui/icons-material/Launch';
import PageHeader from '../../../shared/components/ui/PageHeader';
import SectionHeading from '../../../shared/components/ui/SectionHeading';
import ValidatorDemo from './ValidatorDemo';
import useDocumentTitle from '../../../shared/hooks/useDocumentTitle';
import { aiProcess, aiSolutions, IDEA_VALIDATOR_URL } from '../../../shared/constants/aiSolutions';

const CONTACT_PATH = '/contacto?asunto=ai';

const sectionSx = { py: { xs: 8, md: 12 } };

const ValueProposition = () => (
  <Container maxWidth="md" sx={sectionSx}>
    <Typography sx={{ fontFamily: (t) => t.typography.fontFamilySerif, fontSize: { xs: '1.5rem', md: '2rem' }, lineHeight: 1.35 }}>
      La inteligencia artificial ya no es exclusiva de las grandes empresas. Hoy cualquier negocio puede
      usarla para atender mejor a sus clientes, decidir con datos y ahorrar horas de trabajo manual.
    </Typography>
    <Typography color="text.secondary" sx={{ mt: 3, fontSize: { md: '1.1rem' } }}>
      Mi enfoque es práctico: empezamos por un problema concreto de tu operación, lo resolvemos con la
      tecnología adecuada y comprobamos que de verdad aporta valor antes de crecer. Como ingeniero en
      sistemas con experiencia en arquitectura de software, cuido que cada solución se integre con las
      herramientas que ya usas y que sea segura, mantenible y con costos claros.
    </Typography>
  </Container>
);

const SolutionsList = () => (
  <Box sx={{ ...sectionSx, bgcolor: 'background.subtle', borderBlock: '1px solid', borderColor: 'divider' }}>
    <Container maxWidth="lg">
      <SectionHeading eyebrow="Soluciones" title="Qué puedo construir para tu negocio" />
      {aiSolutions.map((solution, index) => {
        const Icon = solution.icon;
        return (
          <Box
            key={solution.title}
            component="section"
            sx={{
              display: 'grid',
              gridTemplateColumns: { xs: '1fr', md: '80px 1fr 1.3fr' },
              gap: { xs: 2, md: 5 },
              py: { xs: 5, md: 6 },
              borderTop: '1px solid',
              borderColor: 'divider',
            }}
          >
            <Box
              sx={{
                width: 56,
                height: 56,
                borderRadius: 3,
                display: 'grid',
                placeItems: 'center',
                bgcolor: 'background.accentSoft',
                color: 'primary.main',
              }}
            >
              <Icon />
            </Box>
            <div>
              <Typography variant="overline" component="p" color="text.secondary">
                {String(index + 1).padStart(2, '0')}
              </Typography>
              <Typography variant="h3" component="h2" sx={{ mt: 0.5 }}>{solution.title}</Typography>
            </div>
            <div>
              <Typography color="text.secondary">{solution.description}</Typography>
              <Stack direction="row" sx={{ flexWrap: 'wrap', gap: 1, mt: 2.5 }}>
                {solution.highlights.map((highlight) => (
                  <Chip key={highlight} label={highlight} size="small" variant="outlined" />
                ))}
              </Stack>
            </div>
          </Box>
        );
      })}
    </Container>
  </Box>
);

const Process = () => (
  <Container maxWidth="lg" sx={sectionSx}>
    <SectionHeading eyebrow="Proceso" title="Cómo trabajamos" />
    <Grid container spacing={{ xs: 4, md: 5 }} component="ol" sx={{ listStyle: 'none', p: 0, m: 0 }}>
      {aiProcess.map((step, index) => (
        <Grid key={step.title} component="li" size={{ xs: 12, md: 4 }} sx={{ borderTop: '1px solid', borderColor: 'divider', pt: 3 }}>
          <Typography sx={{ fontFamily: (t) => t.typography.fontFamilyMono, fontSize: '0.875rem', color: 'primary.main' }}>
            {String(index + 1).padStart(2, '0')}
          </Typography>
          <Typography variant="h4" component="h3" sx={{ mt: 1 }}>{step.title}</Typography>
          <Typography color="text.secondary" sx={{ mt: 1.5 }}>{step.description}</Typography>
        </Grid>
      ))}
    </Grid>
  </Container>
);

const CallToAction = () => (
  <Box sx={{ ...sectionSx, bgcolor: 'background.paper', borderTop: '1px solid', borderColor: 'divider' }}>
    <Container maxWidth="md" sx={{ textAlign: 'center' }}>
      <Typography variant="h2">¿Tienes un proceso que te quita tiempo o una idea que quieras probar?</Typography>
      <Typography color="text.secondary" sx={{ mt: 2.5, fontSize: { md: '1.1rem' } }}>
        Cuéntame sobre tu negocio y lo que te gustaría resolver. Te respondo para agendar una primera
        conversación de diagnóstico.
      </Typography>
      <Button
        component={RouterLink}
        to={CONTACT_PATH}
        variant="contained"
        size="large"
        endIcon={<ArrowForward />}
        sx={{ mt: 4 }}
      >
        Platiquemos de tu proyecto
      </Button>
    </Container>
  </Box>
);

const AiSolutions = () => {
  useDocumentTitle('Soluciones IA');
  return (
    <>
      <PageHeader
        eyebrow="Soluciones IA"
        title="Inteligencia artificial que trabaja para tu negocio"
        description="Diseño e implemento soluciones de IA a la medida: asistentes que conocen tu negocio, análisis automáticos de inventario y ventas, y agentes que se encargan de las tareas repetitivas para que tu equipo se enfoque en lo importante."
        media={<ValidatorDemo />}
      >
        <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2} sx={{ mt: 4, alignItems: { sm: 'center' } }}>
          <Button component={RouterLink} to={CONTACT_PATH} variant="contained" size="large" endIcon={<ArrowForward />}>
            Platiquemos de tu proyecto
          </Button>
          <Button href={IDEA_VALIDATOR_URL} target="_blank" rel="noreferrer" variant="outlined" size="large" endIcon={<Launch />}>
            Prueba el validador
          </Button>
        </Stack>
      </PageHeader>
      <ValueProposition />
      <SolutionsList />
      <Process />
      <CallToAction />
    </>
  );
};

export default AiSolutions;
