import { Link as RouterLink } from 'react-router-dom';
import { Box, Typography } from '@mui/material';
import { groupByModule } from '../../../shared/lib/courses';

const Syllabus = ({ course, activeSlug, dense = false }) => {
  const modules = groupByModule(course.lessons);

  if (modules.length === 0) {
    return (
      <Typography variant="body2" color="text.secondary">
        Las lecciones de este curso se publicarán pronto.
      </Typography>
    );
  }

  return (
    <Box component="nav" aria-label="Temario">
      {modules.map((group) => (
        <Box key={group.module} sx={{ '& + &': { mt: 3 } }}>
          <Typography variant="overline" component="p" color="text.secondary" sx={{ mb: 1 }}>
            {group.module}
          </Typography>
          <Box component="ol" sx={{ listStyle: 'none', p: 0, m: 0 }}>
            {group.lessons.map((lesson) => {
              const active = lesson.slug === activeSlug;
              return (
                <li key={lesson.slug}>
                  <Box
                    component={RouterLink}
                    to={`/cursos/${course.slug}/${lesson.slug}`}
                    aria-current={active ? 'page' : undefined}
                    sx={{
                      display: 'grid',
                      gridTemplateColumns: '28px 1fr auto',
                      gap: 1,
                      alignItems: 'baseline',
                      px: 1.5,
                      py: dense ? 1 : 1.25,
                      mx: -1.5,
                      borderRadius: 2,
                      textDecoration: 'none',
                      color: active ? 'primary.main' : 'text.primary',
                      bgcolor: active ? 'background.accentSoft' : 'transparent',
                      '&:hover': { bgcolor: active ? 'background.accentSoft' : 'background.subtle' },
                    }}
                  >
                    <Typography variant="caption" sx={{ fontFamily: (t) => t.typography.fontFamilyMono, color: active ? 'primary.main' : 'text.secondary' }}>
                      {String(lesson.number).padStart(2, '0')}
                    </Typography>
                    <Typography variant="body2" sx={{ fontWeight: active ? 600 : 400 }}>
                      {lesson.title}
                      {lesson.draft && <Box component="span" sx={{ color: 'primary.main' }}> · borrador</Box>}
                    </Typography>
                    {lesson.duration && (
                      <Typography variant="caption" color="text.secondary" sx={{ whiteSpace: 'nowrap' }}>
                        {lesson.duration}
                      </Typography>
                    )}
                  </Box>
                </li>
              );
            })}
          </Box>
        </Box>
      ))}
    </Box>
  );
};

export default Syllabus;
