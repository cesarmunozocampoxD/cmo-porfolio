import { Box, Container, Typography } from '@mui/material';

const PageHeader = ({ eyebrow, title, description, children, maxWidth = 'lg' }) => (
  <Box component="header" sx={{ borderBottom: '1px solid', borderColor: 'divider' }}>
    <Container maxWidth={maxWidth} sx={{ pt: { xs: 6, md: 10 }, pb: { xs: 5, md: 7 } }}>
      {eyebrow && (
        <Typography variant="overline" component="p" color="primary" sx={{ mb: 2 }}>
          {eyebrow}
        </Typography>
      )}
      <Typography variant="h1" sx={{ maxWidth: 900 }}>
        {title}
      </Typography>
      {description && (
        <Typography variant="body1" color="text.secondary" sx={{ mt: 3, maxWidth: 640, fontSize: '1.15rem' }}>
          {description}
        </Typography>
      )}
      {children}
    </Container>
  </Box>
);

export default PageHeader;
