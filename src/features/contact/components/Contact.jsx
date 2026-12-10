import { Box, Container, Grid, Link, Paper, Stack, Typography } from '@mui/material';
import { Email, GitHub, LinkedIn } from '@mui/icons-material';
import useDocumentTitle from '../../../shared/hooks/useDocumentTitle';
import profile from '../../../shared/constants/profile';
import ContactForm from './ContactForm';

const channels = [
  { icon: Email, label: 'Correo', value: profile.contact.email, href: `mailto:${profile.contact.email}` },
  { icon: LinkedIn, label: 'LinkedIn', value: 'developer-cesar-munoz-ocampo', href: profile.contact.social.linkedin },
  { icon: GitHub, label: 'GitHub', value: 'cesarmunozocampoxD', href: profile.contact.social.github },
];

const Contact = () => {
  useDocumentTitle('Contacto');
  return (
    <Container maxWidth="lg" sx={{ py: { xs: 6, md: 10 } }}>
      <Grid container spacing={{ xs: 6, md: 10 }}>
        <Grid size={{ xs: 12, md: 5 }}>
          <Typography variant="overline" component="p" color="primary" sx={{ mb: 2 }}>Contacto</Typography>
          <Typography variant="h1">Hablemos.</Typography>
          <Typography color="text.secondary" sx={{ mt: 3, fontSize: '1.15rem' }}>
            Si tienes un proyecto en mente, quieres inscribirte en un curso, necesitas orientación o
            simplemente deseas saludar, me encantará saber de ti. Respondo en uno o dos días hábiles.
          </Typography>

          <Stack sx={{ mt: 6, borderTop: '1px solid', borderColor: 'divider' }}>
            {channels.map(({ icon, label, value, href }) => {
              const Icon = icon;
              return (
              <Link
                key={label}
                href={href}
                target={href.startsWith('mailto:') ? undefined : '_blank'}
                rel="noreferrer"
                underline="none"
                sx={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 2,
                  py: 2.5,
                  borderBottom: '1px solid',
                  borderColor: 'divider',
                  color: 'text.primary',
                  '&:hover .channel-value': { color: 'primary.main' },
                }}
              >
                <Icon fontSize="small" sx={{ color: 'text.secondary' }} />
                <Box sx={{ minWidth: 0 }}>
                  <Typography variant="overline" component="p" color="text.secondary">{label}</Typography>
                  <Typography className="channel-value" sx={{ fontWeight: 500, overflowWrap: 'anywhere', transition: 'color .15s ease' }}>
                    {value}
                  </Typography>
                </Box>
              </Link>
              );
            })}
          </Stack>
        </Grid>

        <Grid size={{ xs: 12, md: 7 }}>
          <Paper variant="outlined" sx={{ p: { xs: 3, md: 5 }, borderRadius: 5, borderColor: 'divider' }}>
            <Typography variant="h3" component="h2">Envíame un mensaje</Typography>
            <Typography color="text.secondary" sx={{ mt: 1, mb: 4 }}>
              Completa el formulario y me pondré en contacto contigo lo antes posible.
            </Typography>
            <ContactForm />
          </Paper>
        </Grid>
      </Grid>
    </Container>
  );
};

export default Contact;
