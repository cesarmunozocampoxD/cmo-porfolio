import { Link as RouterLink } from 'react-router-dom';
import { Box, Typography } from '@mui/material';
import { SITE_NAME } from '../../constants/site';

const Logo = ({ onClick }) => (
  <Typography
    component={RouterLink}
    to="/"
    onClick={onClick}
    aria-label="Ir al inicio"
    sx={{
      fontFamily: (t) => t.typography.fontFamilySerif,
      fontSize: { xs: '1.3rem', md: '1.45rem' },
      fontWeight: 500,
      letterSpacing: '-0.02em',
      color: 'text.primary',
      textDecoration: 'none',
      whiteSpace: 'nowrap',
    }}
  >
    {SITE_NAME}
    <Box component="span" sx={{ color: 'primary.main' }}>.</Box>
  </Typography>
);

export default Logo;
