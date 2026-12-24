import { Link as RouterLink } from 'react-router-dom';
import { Box, Button, Container, Grid, Link, Stack, Typography } from '@mui/material';
import ArrowForward from '@mui/icons-material/ArrowForward';
import Launch from '@mui/icons-material/Launch';
import SectionHeading from '../../../shared/components/ui/SectionHeading';
import useDocumentTitle from '../../../shared/hooks/useDocumentTitle';
import profile from '../../../shared/constants/profile';
import services from '../../../shared/constants/services';
import topics from '../../../shared/constants/topics';
import { getPosts } from '../../../shared/lib/posts';
import PostListItem from '../../blog/components/PostListItem';
import ValidatorDemo from '../../ai-solutions/components/ValidatorDemo';
import { IDEA_VALIDATOR_URL } from '../../../shared/constants/aiSolutions';

const sectionSx = { py: { xs: 8, md: 12 } };

const Topics = () => (
  <>
    <Typography variant="overline" component="p" color="text.secondary" sx={{ mb: 1 }}>
      Escribo sobre
    </Typography>
    <Box component="ol" sx={{ listStyle: 'none', p: 0, m: 0, borderTop: '1px solid', borderColor: 'divider' }}>
      {topics.map((topic, index) => (
        <li key={topic.tag}>
          <Box
            component={RouterLink}
            to={`/blog?tag=${topic.tag}`}
            sx={{
              display: 'grid',
              gridTemplateColumns: '40px 1fr auto',
              gap: 1.5,
              alignItems: 'baseline',
              py: 2.25,
              borderBottom: '1px solid',
              borderColor: 'divider',
              color: 'text.primary',
              textDecoration: 'none',
              '& .topic-title, & .topic-arrow': { transition: 'color .15s ease, transform .15s ease' },
              '&:hover .topic-title, &:hover .topic-arrow': { color: 'primary.main' },
              '&:hover .topic-arrow': { transform: 'translateX(4px)' },
            }}
          >
            <Typography sx={{ fontFamily: (t) => t.typography.fontFamilyMono, fontSize: '0.875rem', color: 'primary.main' }}>
              {String(index + 1).padStart(2, '0')}
            </Typography>
            <div>
              <Typography className="topic-title" sx={{ fontFamily: (t) => t.typography.fontFamilySerif, fontSize: { xs: '1.35rem', md: '1.5rem' }, lineHeight: 1.25 }}>
                {topic.title}
              </Typography>
              <Typography variant="body2" color="text.secondary" sx={{ mt: 0.5 }}>
                {topic.description}
              </Typography>
            </div>
            <Typography className="topic-arrow" aria-hidden="true" sx={{ color: 'text.secondary' }}>
              →
            </Typography>
          </Box>
        </li>
      ))}
    </Box>
  </>
);

const Hero = () => (
  <Container maxWidth="lg" sx={{ pt: { xs: 6, md: 12 }, pb: { xs: 8, md: 12 } }}>
    <Stack direction="row" spacing={1} sx={{ alignItems: 'center', mb: 3 }}>
      <Box sx={{ width: 8, height: 8, borderRadius: '50%', bgcolor: 'primary.main', boxShadow: (t) => `0 0 0 4px ${t.palette.background.accentSoft}` }} />
      <Typography variant="overline" component="p" color="text.secondary">
        Disponible para consultoría y mentoría
      </Typography>
    </Stack>
    <Typography variant="h1" sx={{ fontSize: 'clamp(2.75rem, 7vw, 5.75rem)', maxWidth: 1040 }}>
      Construir buen software{' '}
      <Box component="em" sx={{ color: 'primary.main' }}>en la era de la IA</Box>.
    </Typography>

    <Grid container spacing={{ xs: 6, md: 8 }} sx={{ mt: { xs: 5, md: 8 } }}>
      <Grid size={{ xs: 12, md: 6 }}>
        <Typography color="text.secondary" sx={{ maxWidth: 560, fontSize: { md: '1.2rem' } }}>
          Soy {profile.personalInfo.name}, {profile.personalInfo.title.toLowerCase()} con más de
          siete años construyendo aplicaciones web, APIs y microservicios. Aquí comparto artículos
          y lo que aprendo en el camino.
        </Typography>
        <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2} sx={{ mt: 4, alignItems: { xs: 'stretch', sm: 'center' } }}>
          <Button component={RouterLink} to="/blog" variant="contained" size="large" endIcon={<ArrowForward />}>
            Leer el blog
          </Button>
          <Button href={IDEA_VALIDATOR_URL} target="_blank" rel="noreferrer" variant="outlined" size="large" endIcon={<Launch />}>
            Valida tu idea con IA
          </Button>
        </Stack>
      </Grid>

      <Grid size={{ xs: 12, md: 6 }}>
        <Topics />
      </Grid>
    </Grid>

    <Grid container sx={{ mt: { xs: 8, md: 12 }, borderTop: '1px solid', borderColor: 'divider' }}>
      {profile.personalInfo.stats.map((stat) => (
        <Grid key={stat.label} size={{ xs: 12, sm: 4 }} sx={{ pt: 4, pb: { xs: 1, sm: 0 } }}>
          <Typography sx={{ fontFamily: (t) => t.typography.fontFamilySerif, fontSize: { xs: '2.75rem', md: '3.5rem' }, lineHeight: 1 }}>
            {stat.value}
          </Typography>
          <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>{stat.label}</Typography>
        </Grid>
      ))}
    </Grid>
  </Container>
);

const validatorPoints = [
  { title: 'Viabilidad', description: 'Mercado, competencia y modelo de ingresos.' },
  { title: 'Alcance', description: 'Qué incluye una primera versión y con qué tecnología.' },
  { title: 'Presupuesto', description: 'Rango estimado de inversión y tiempos.' },
];

const ValidatorPromo = () => (
  <Box component="section" sx={{ ...sectionSx, bgcolor: 'background.subtle', borderTop: '1px solid', borderColor: 'divider' }}>
    <Container maxWidth="lg">
      <Grid container spacing={{ xs: 5, md: 8 }} sx={{ alignItems: 'center' }}>
        <Grid size={{ xs: 12, md: 6 }}>
          <Typography variant="overline" component="p" color="primary">
            Soluciones IA · Pruébalo ahora
          </Typography>
          <Typography variant="h2" sx={{ mt: 1 }}>
            ¿Tienes una idea de aplicación? Valídala con un panel de agentes de IA
          </Typography>
          <Typography color="text.secondary" sx={{ mt: 2.5, fontSize: { md: '1.1rem' } }}>
            Cuéntala en un chat y un equipo de agentes especialistas la analiza contigo en minutos.
            Al final obtienes un resumen listo para cotizar.
          </Typography>
          <Box component="ul" sx={{ listStyle: 'none', p: 0, m: 0, mt: 3, borderTop: '1px solid', borderColor: 'divider' }}>
            {validatorPoints.map((point, index) => (
              <Box
                component="li"
                key={point.title}
                sx={{ display: 'grid', gridTemplateColumns: '40px 1fr', gap: 1.5, alignItems: 'baseline', py: 1.75, borderBottom: '1px solid', borderColor: 'divider' }}
              >
                <Typography sx={{ fontFamily: (t) => t.typography.fontFamilyMono, fontSize: '0.875rem', color: 'primary.main' }}>
                  {String(index + 1).padStart(2, '0')}
                </Typography>
                <Typography>
                  <Box component="strong" sx={{ fontWeight: 600 }}>{point.title}.</Box>{' '}
                  <Box component="span" sx={{ color: 'text.secondary' }}>{point.description}</Box>
                </Typography>
              </Box>
            ))}
          </Box>
          <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2} sx={{ mt: 4, alignItems: { xs: 'stretch', sm: 'center' } }}>
            <Button href={IDEA_VALIDATOR_URL} target="_blank" rel="noreferrer" variant="contained" size="large" endIcon={<Launch />} sx={{ whiteSpace: 'nowrap' }}>
              Prueba el validador
            </Button>
            <Button component={RouterLink} to="/soluciones-ia" size="large" endIcon={<ArrowForward />} sx={{ whiteSpace: 'nowrap' }}>
              Ver Soluciones IA
            </Button>
          </Stack>
        </Grid>
        <Grid size={{ xs: 12, md: 6 }}>
          <ValidatorDemo />
        </Grid>
      </Grid>
    </Container>
  </Box>
);

const LatestPosts = () => {
  const posts = getPosts().slice(0, 3);
  return (
    <Box sx={{ ...sectionSx, bgcolor: 'background.paper', borderBlock: '1px solid', borderColor: 'divider' }}>
      <Container maxWidth="lg">
        <SectionHeading eyebrow="Blog" title="Últimos artículos" actionLabel="Ver todos" actionTo="/blog" />
        {posts.length > 0 ? (
          <Box sx={{ borderBottom: '1px solid', borderColor: 'divider' }}>
            {posts.map((post) => <PostListItem key={post.slug} post={post} />)}
          </Box>
        ) : (
          <Typography color="text.secondary">Pronto publicaré el primer artículo.</Typography>
        )}
      </Container>
    </Box>
  );
};

const ServicesStrip = () => (
  <Box sx={{ ...sectionSx, bgcolor: 'background.subtle' }}>
    <Container maxWidth="lg">
      <SectionHeading eyebrow="Servicios" title="Cómo puedo ayudarte" actionLabel="Ver servicios" actionTo="/servicios" />
      <Box component="ol" sx={{ listStyle: 'none', p: 0, m: 0 }}>
        {services.map((service, index) => (
          <Box
            component="li"
            key={service.title}
            sx={{
              display: 'grid',
              gridTemplateColumns: { xs: '48px 1fr', md: '80px 1fr 1.2fr' },
              gap: { xs: 2, md: 4 },
              py: 3.5,
              borderTop: '1px solid',
              borderColor: 'divider',
            }}
          >
            <Typography sx={{ fontFamily: (t) => t.typography.fontFamilyMono, color: 'primary.main', pt: 0.75 }}>
              {String(index + 1).padStart(2, '0')}
            </Typography>
            <Typography variant="h4" component="h3">{service.title}</Typography>
            <Typography color="text.secondary" sx={{ gridColumn: { xs: '2', md: 'auto' } }}>
              {service.description}
            </Typography>
          </Box>
        ))}
      </Box>
    </Container>
  </Box>
);

const AboutTeaser = () => (
  <Container maxWidth="md" sx={{ ...sectionSx, textAlign: 'center' }}>
    <Typography variant="overline" component="p" color="primary">Sobre mí</Typography>
    <Typography
      component="blockquote"
      sx={{ m: 0, mt: 2, fontFamily: (t) => t.typography.fontFamilySerif, fontSize: { xs: '1.6rem', md: '2.25rem' }, lineHeight: 1.35, fontStyle: 'italic' }}
    >
      “Más que acumular tecnologías, busco comprender cómo cada una puede ayudar a crear software
      eficiente, confiable y verdaderamente útil.”
    </Typography>
    <Link component={RouterLink} to="/sobre-mi" sx={{ display: 'inline-block', mt: 4, fontWeight: 600, color: 'text.primary', '&:hover': { color: 'primary.main' } }}>
      Lee mi historia →
    </Link>
  </Container>
);

const Home = () => {
  useDocumentTitle();
  return (
    <>
      <Hero />
      <ValidatorPromo />
      <LatestPosts />
      <ServicesStrip />
      <AboutTeaser />
    </>
  );
};

export default Home;
