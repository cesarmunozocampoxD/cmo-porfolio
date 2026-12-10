import { useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Box, Chip, Container, InputAdornment, Stack, TextField, Typography } from '@mui/material';
import SearchIcon from '@mui/icons-material/Search';
import PageHeader from '../../../shared/components/ui/PageHeader';
import useDocumentTitle from '../../../shared/hooks/useDocumentTitle';
import { getPosts, getTags } from '../../../shared/lib/posts';
import PostListItem from './PostListItem';

const normalize = (text) => text.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();

const BlogList = () => {
  useDocumentTitle('Blog');
  const [params, setParams] = useSearchParams();
  const tag = params.get('tag') ?? '';
  const query = params.get('q') ?? '';
  const tags = getTags();

  const posts = useMemo(() => {
    const needle = normalize(query.trim());
    return getPosts().filter((post) => {
      if (tag && !post.tags.includes(tag)) return false;
      if (!needle) return true;
      return normalize(`${post.title} ${post.description} ${post.tags.join(' ')}`).includes(needle);
    });
  }, [tag, query]);

  const updateParam = (key, value) => {
    const next = new URLSearchParams(params);
    if (value) next.set(key, value);
    else next.delete(key);
    setParams(next, { replace: true });
  };

  return (
    <>
      <PageHeader
        eyebrow="Blog"
        title="Notas sobre desarrollo, arquitectura de software e IA"
        description="Lo que aprendo construyendo software: buenas prácticas de desarrollo, decisiones de arquitectura y cómo aprovechar la inteligencia artificial en proyectos reales."
      >
        <Stack spacing={2.5} sx={{ mt: 5 }}>
          <TextField
            value={query}
            onChange={(e) => updateParam('q', e.target.value)}
            placeholder="Buscar artículos"
            size="small"
            sx={{ maxWidth: 420 }}
            slotProps={{
              input: {
                startAdornment: (
                  <InputAdornment position="start">
                    <SearchIcon fontSize="small" />
                  </InputAdornment>
                ),
              },
              htmlInput: { 'aria-label': 'Buscar artículos' },
            }}
          />
          {tags.length > 0 && (
            <Stack direction="row" sx={{ flexWrap: 'wrap', gap: 1 }}>
              <Chip
                label="Todos"
                onClick={() => updateParam('tag', '')}
                color={tag ? 'default' : 'primary'}
                variant={tag ? 'outlined' : 'filled'}
              />
              {tags.map((t) => (
                <Chip
                  key={t}
                  label={`#${t}`}
                  onClick={() => updateParam('tag', t === tag ? '' : t)}
                  color={t === tag ? 'primary' : 'default'}
                  variant={t === tag ? 'filled' : 'outlined'}
                />
              ))}
            </Stack>
          )}
        </Stack>
      </PageHeader>

      <Container maxWidth="lg" sx={{ py: { xs: 4, md: 6 } }}>
        {posts.length > 0 ? (
          <Box sx={{ borderBottom: '1px solid', borderColor: 'divider' }}>
            {posts.map((post) => (
              <PostListItem key={post.slug} post={post} />
            ))}
          </Box>
        ) : (
          <Typography color="text.secondary" sx={{ py: 8, textAlign: 'center' }}>
            No encontré artículos con esos filtros.
          </Typography>
        )}
      </Container>
    </>
  );
};

export default BlogList;
