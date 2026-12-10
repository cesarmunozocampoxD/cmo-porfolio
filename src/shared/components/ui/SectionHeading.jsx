import { Link as RouterLink } from 'react-router-dom';
import { Box, Link, Typography } from '@mui/material';

const SectionHeading = ({ eyebrow, title, actionLabel, actionTo }) => (
  <Box
    sx={{
      display: 'flex',
      alignItems: { xs: 'flex-start', sm: 'flex-end' },
      flexDirection: { xs: 'column', sm: 'row' },
      justifyContent: 'space-between',
      gap: 2,
      mb: { xs: 4, md: 5 },
    }}
  >
    <div>
      {eyebrow && (
        <Typography variant="overline" component="p" color="primary" sx={{ mb: 1 }}>
          {eyebrow}
        </Typography>
      )}
      <Typography variant="h2">{title}</Typography>
    </div>
    {actionTo && (
      <Link
        component={RouterLink}
        to={actionTo}
        sx={{ color: 'text.primary', fontWeight: 600, whiteSpace: 'nowrap', '&:hover': { color: 'primary.main' } }}
      >
        {actionLabel} →
      </Link>
    )}
  </Box>
);

export default SectionHeading;
