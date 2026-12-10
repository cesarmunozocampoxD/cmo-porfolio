import { Link as RouterLink, useParams } from 'react-router-dom';
import { Box, Button, Chip, Container, Divider, Grid, Link, Stack, Typography } from '@mui/material';
import ArrowBack from '@mui/icons-material/ArrowBack';
import Markdown from '../../../shared/components/ui/Markdown';
import NotFound from '../../../shared/components/layout/NotFound';
import useDocumentTitle from '../../../shared/hooks/useDocumentTitle';
import profile from '../../../shared/constants/profile';
import { formatDate } from '../../../shared/lib/markdown';
import { getPost, getPosts } from '../../../shared/lib/posts';

const NeighbourLink = ({ post, label, align }) => (
  <Box
    component={RouterLink}
    to={`/blog/${post.slug}`}
    sx={{
      display: 'block',
      height: '100%',
      p: 3,
      borderRadius: 4,
      border: '1px solid',
      borderColor: 'divider',
      textDecoration: 'none',
      textAlign: align,
      color: 'text.primary',
      transition: 'border-color .15s ease',
      '&:hover': { borderColor: 'primary.main' },
    }}
  >
    <Typography variant="overline" component="p" color="text.secondary">{label}</Typography>
    <Typography variant="h5" component="p" sx={{ mt: 0.5 }}>{post.title}</Typography>
  </Box>
);

const BlogPost = () => {
  const { slug } = useParams();
  const post = getPost(slug);
  useDocumentTitle(post?.title);

  if (!post) {
    return <NotFound title="No encontré ese artículo" description="Quizá cambió de dirección. Échale un vistazo al blog completo." />;
  }

  const posts = getPosts();
  const index = posts.indexOf(post);
  const newer = posts[index - 1];
  const older = posts[index + 1];

  return (
    <Box component="article" sx={{ pb: { xs: 8, md: 12 } }}>
      <Container maxWidth="md" sx={{ pt: { xs: 4, md: 8 } }}>
        <Button component={RouterLink} to="/blog" startIcon={<ArrowBack />} sx={{ ml: -1.5, mb: 4, color: 'text.secondary' }}>
          Blog
        </Button>

        <Stack direction="row" sx={{ flexWrap: 'wrap', gap: 1, mb: 3 }}>
          {post.draft && <Chip label="Borrador (solo visible en desarrollo)" size="small" color="primary" />}
          {post.tags.map((tag) => (
            <Chip
              key={tag}
              component={RouterLink}
              to={`/blog?tag=${encodeURIComponent(tag)}`}
              clickable
              label={`#${tag}`}
              size="small"
              variant="outlined"
            />
          ))}
        </Stack>

        <Typography variant="h1" sx={{ fontSize: 'clamp(2.3rem, 5vw, 3.6rem)' }}>{post.title}</Typography>
        {post.description && (
          <Typography
            sx={{ mt: 3, fontFamily: (t) => t.typography.fontFamilySerif, fontSize: { xs: '1.25rem', md: '1.45rem' }, lineHeight: 1.5, color: 'text.secondary' }}
          >
            {post.description}
          </Typography>
        )}

        <Typography variant="body2" color="text.secondary" sx={{ mt: 4 }}>
          Por{' '}
          <Box component="span" sx={{ color: 'text.primary', fontWeight: 600 }}>{profile.personalInfo.name}</Box>
          {' · '}
          <time dateTime={post.date}>{formatDate(post.date)}</time> · {post.minutes} min de lectura
        </Typography>

        <Divider sx={{ my: { xs: 5, md: 6 } }} />

        <Markdown>{post.body}</Markdown>

        <Box
          sx={{
            mt: { xs: 8, md: 10 },
            p: { xs: 3, md: 4 },
            borderRadius: 4,
            bgcolor: 'background.subtle',
            display: 'flex',
            flexDirection: { xs: 'column', sm: 'row' },
            gap: 3,
            alignItems: { sm: 'center' },
          }}
        >
          <Box sx={{ flex: 1 }}>
            <Typography variant="overline" component="p" color="text.secondary">Escrito por</Typography>
            <Typography variant="h4" component="p">{profile.personalInfo.name}</Typography>
            <Typography variant="body2" color="text.secondary" sx={{ mt: 0.5 }}>
              {profile.personalInfo.tagline}{' '}
              <Link component={RouterLink} to="/sobre-mi">Conoce mi historia</Link>.
            </Typography>
          </Box>
          <Button component={RouterLink} to="/contacto" variant="contained">Escríbeme</Button>
        </Box>

        {(newer || older) && (
          <Grid container spacing={2} sx={{ mt: 4 }}>
            <Grid size={{ xs: 12, sm: 6 }}>
              {older && <NeighbourLink post={older} label="← Anterior" align="left" />}
            </Grid>
            <Grid size={{ xs: 12, sm: 6 }}>
              {newer && <NeighbourLink post={newer} label="Siguiente →" align="right" />}
            </Grid>
          </Grid>
        )}
      </Container>
    </Box>
  );
};

export default BlogPost;
