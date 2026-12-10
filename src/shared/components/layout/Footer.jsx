import { Link as RouterLink } from 'react-router-dom';
import { Box, Button, Container, Divider, Grid, Link, Stack, Typography } from '@mui/material';
import ArrowOutward from '@mui/icons-material/ArrowOutward';
import navigation from '../../constants/navigation';
import profile from '../../constants/profile';
import Logo from './Logo';

const columnTitleSx = { color: 'text.secondary', display: 'block', mb: 2 };
const linkSx = { color: 'text.primary', textDecoration: 'none', '&:hover': { color: 'primary.main' } };

const Footer = () => (
  <Box component="footer" sx={{ mt: 'auto', borderTop: '1px solid', borderColor: 'divider', bgcolor: 'background.default' }}>
    <Container maxWidth="lg" sx={{ py: { xs: 8, md: 10 } }}>
      <Grid container spacing={{ xs: 6, md: 4 }}>
        <Grid size={{ xs: 12, md: 6 }}>
          <Typography variant="h2" component="p" sx={{ maxWidth: 520, mb: 3 }}>
            ¿Tienes un proyecto o una idea?{' '}
            <Box component="span" sx={{ fontStyle: 'italic', color: 'primary.main' }}>Hablemos.</Box>
          </Typography>
          <Button component={RouterLink} to="/contacto" variant="contained" size="large" endIcon={<ArrowOutward />}>
            Escríbeme
          </Button>
        </Grid>

        <Grid size={{ xs: 6, md: 3 }}>
          <Typography variant="overline" sx={columnTitleSx}>Explorar</Typography>
          <Stack spacing={1.25}>
            {navigation.map((item) => (
              <Link key={item.to} component={RouterLink} to={item.to} sx={linkSx}>
                {item.label}
              </Link>
            ))}
          </Stack>
        </Grid>

        <Grid size={{ xs: 6, md: 3 }}>
          <Typography variant="overline" sx={columnTitleSx}>Contacto</Typography>
          <Stack spacing={1.25}>
            <Link href={`mailto:${profile.contact.email}`} sx={{ ...linkSx, wordBreak: 'break-all' }}>
              Correo
            </Link>
            <Link href={profile.contact.social.linkedin} target="_blank" rel="noreferrer" sx={linkSx}>
              LinkedIn ↗
            </Link>
            <Link href={profile.contact.social.github} target="_blank" rel="noreferrer" sx={linkSx}>
              GitHub ↗
            </Link>
            <Link href={profile.contact.cvPdf} target="_blank" rel="noreferrer" sx={linkSx}>
              Currículum (PDF) ↗
            </Link>
          </Stack>
        </Grid>
      </Grid>

      <Divider sx={{ my: 6 }} />

      <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2} sx={{ justifyContent: 'space-between', alignItems: { sm: 'center' } }}>
        <Logo />
        <Typography variant="body2" color="text.secondary">
          © {new Date().getFullYear()} {profile.personalInfo.name}. Escrito y construido con React.
        </Typography>
      </Stack>
    </Container>
  </Box>
);

export default Footer;
