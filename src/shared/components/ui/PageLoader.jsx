import { Box, LinearProgress } from '@mui/material';

const PageLoader = () => (
  <Box sx={{ flex: 1, minHeight: '60vh' }} role="status" aria-label="Cargando">
    <LinearProgress sx={{ height: 2 }} />
  </Box>
);

export default PageLoader;
