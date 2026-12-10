import { Link as RouterLink } from 'react-router-dom';
import { Box, Button, Chip, Container, Stack, Typography } from '@mui/material';
import PageHeader from '../../../shared/components/ui/PageHeader';
import useDocumentTitle from '../../../shared/hooks/useDocumentTitle';
import services from '../../../shared/constants/services';

const Services = () => {
  useDocumentTitle('Servicios');
  return (
    <>
      <PageHeader
        eyebrow="Servicios"
        title="Consultoría, desarrollo y mentoría"
        description="Disponible para proyectos de desarrollo, revisiones de arquitectura de software, integración de inteligencia artificial y mentoría técnica. Construyamos juntos una gran solución."
      />
      <Container maxWidth="lg" sx={{ py: { xs: 4, md: 8 } }}>
        {services.map((service, index) => {
          const Icon = service.icon;
          return (
            <Box
              key={service.title}
              component="section"
              sx={{
                display: 'grid',
                gridTemplateColumns: { xs: '1fr', md: '80px 1fr 1.3fr' },
                gap: { xs: 2, md: 5 },
                py: { xs: 5, md: 6 },
                borderTop: index === 0 ? 0 : '1px solid',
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
                <Typography variant="h3" component="h2" sx={{ mt: 0.5 }}>{service.title}</Typography>
              </div>
              <div>
                <Typography color="text.secondary">{service.description}</Typography>
                <Stack direction="row" sx={{ flexWrap: 'wrap', gap: 1, mt: 2.5 }}>
                  {service.highlights.map((highlight) => (
                    <Chip key={highlight} label={highlight} size="small" variant="outlined" />
                  ))}
                </Stack>
                <Button
                  component={RouterLink}
                  to="/contacto?asunto=consulting"
                  sx={{ mt: 3, ml: -1.5 }}
                >
                  Solicitar este servicio →
                </Button>
              </div>
            </Box>
          );
        })}
      </Container>
    </>
  );
};

export default Services;
