import { Box, Chip, Stack, Typography } from '@mui/material';

const WorkHistory = ({ items }) => (
  <Box component="ol" sx={{ listStyle: 'none', p: 0, m: 0 }}>
    {items.map((item) => (
      <Box
        component="li"
        key={`${item.institution}-${item.period}`}
        sx={{
          display: 'grid',
          gridTemplateColumns: { xs: '1fr', md: '220px 1fr' },
          gap: { xs: 1, md: 4 },
          py: 4,
          borderTop: '1px solid',
          borderColor: 'divider',
        }}
      >
        <Typography variant="overline" component="p" color="text.secondary" sx={{ pt: { md: 0.5 } }}>
          {item.period}
        </Typography>
        <Box>
          <Stack direction="row" sx={{ alignItems: 'center', flexWrap: 'wrap', gap: 1.5 }}>
            <Typography variant="h4" component="h3">{item.institution}</Typography>
            {item.type && <Chip label={item.type} size="small" variant="outlined" />}
          </Stack>
          <Typography color="primary" sx={{ fontWeight: 500, mt: 0.5 }}>{item.title}</Typography>
          {item.description && (
            <Typography color="text.secondary" sx={{ mt: 1.5, maxWidth: 640 }}>
              {item.description}
            </Typography>
          )}
        </Box>
      </Box>
    ))}
  </Box>
);

export default WorkHistory;
