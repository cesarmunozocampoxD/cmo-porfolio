import { Link as RouterLink } from 'react-router-dom';
import { Button, Container, Stack, Typography } from '@mui/material';
import useDocumentTitle from '../../hooks/useDocumentTitle';

const NotFound = ({ title = 'Esta página no existe', description = 'Puede que el enlace esté roto o que el contenido se haya movido.' }) => {
  useDocumentTitle('Página no encontrada');
  return (
    <Container maxWidth="md" sx={{ py: { xs: 10, md: 16 }, textAlign: 'center' }}>
      <Typography variant="overline" component="p" color="primary">Error 404</Typography>
      <Typography variant="h1" sx={{ my: 2 }}>{title}</Typography>
      <Typography color="text.secondary" sx={{ mb: 4 }}>{description}</Typography>
      <Stack direction="row" spacing={1.5} sx={{ justifyContent: 'center' }}>
        <Button component={RouterLink} to="/" variant="contained">Ir al inicio</Button>
        <Button component={RouterLink} to="/blog" variant="outlined">Leer el blog</Button>
      </Stack>
    </Container>
  );
};

export default NotFound;
