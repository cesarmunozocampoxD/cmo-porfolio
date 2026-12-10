import { Link as RouterLink } from 'react-router-dom';
import { Box, Chip, Stack, Typography } from '@mui/material';
import { formatDate } from '../../../shared/lib/markdown';

const PostListItem = ({ post }) => (
  <Box
    component="article"
    sx={{
      position: 'relative',
      display: 'grid',
      gridTemplateColumns: { xs: '1fr', md: '180px 1fr' },
      gap: { xs: 1, md: 4 },
      py: { xs: 3.5, md: 4.5 },
      borderTop: '1px solid',
      borderColor: 'divider',
      '&:hover .post-title': { color: 'primary.main' },
    }}
  >
    <Typography variant="overline" component="p" color="text.secondary" sx={{ pt: { md: 0.75 } }}>
      <time dateTime={post.date}>{formatDate(post.date)}</time>
      {post.draft && <Box component="span" sx={{ color: 'primary.main' }}> · borrador</Box>}
    </Typography>
    <div>
      <Typography
        variant="h3"
        component={RouterLink}
        to={`/blog/${post.slug}`}
        className="post-title"
        sx={{
          display: 'block',
          color: 'text.primary',
          textDecoration: 'none',
          transition: 'color .15s ease',
          '&::after': { content: '""', position: 'absolute', inset: 0 },
        }}
      >
        {post.title}
      </Typography>
      {post.description && (
        <Typography color="text.secondary" sx={{ mt: 1.25, maxWidth: 680 }}>
          {post.description}
        </Typography>
      )}
      <Stack direction="row" spacing={1} sx={{ mt: 2, alignItems: 'center', flexWrap: 'wrap', rowGap: 1 }}>
        <Typography variant="caption" color="text.secondary" sx={{ mr: 0.5 }}>
          {post.minutes} min de lectura
        </Typography>
        {post.tags.map((tag) => (
          <Chip key={tag} label={`#${tag}`} size="small" variant="outlined" />
        ))}
      </Stack>
    </div>
  </Box>
);

export default PostListItem;
