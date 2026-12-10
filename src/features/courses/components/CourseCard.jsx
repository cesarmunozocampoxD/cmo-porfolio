import { Link as RouterLink } from 'react-router-dom';
import { Box, Card, CardActionArea, Chip, Stack, Typography } from '@mui/material';
import { STATUS_LABEL } from '../utils';

const CourseCard = ({ course, index }) => (
  <Card sx={{ height: '100%', transition: 'border-color .15s ease, transform .2s ease', '&:hover': { borderColor: 'primary.main', transform: 'translateY(-2px)' } }}>
    <CardActionArea
      component={RouterLink}
      to={`/cursos/${course.slug}`}
      sx={{ height: '100%', display: 'flex', flexDirection: 'column', alignItems: 'stretch' }}
    >
      <Box
        sx={{
          position: 'relative',
          px: 3,
          pt: 3,
          pb: 2.5,
          bgcolor: 'background.subtle',
          borderBottom: '1px solid',
          borderColor: 'divider',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'flex-start',
        }}
      >
        <Typography
          aria-hidden="true"
          sx={{ fontFamily: (t) => t.typography.fontFamilySerif, fontSize: '3.5rem', lineHeight: 1, fontStyle: 'italic', color: 'primary.main' }}
        >
          {String(index + 1).padStart(2, '0')}
        </Typography>
        <Chip
          label={STATUS_LABEL[course.status]}
          size="small"
          color={course.status === 'disponible' ? 'primary' : 'default'}
          variant={course.status === 'disponible' ? 'filled' : 'outlined'}
        />
      </Box>
      <Box sx={{ p: 3, flex: 1, display: 'flex', flexDirection: 'column' }}>
        <Typography variant="overline" component="p" color="text.secondary">{course.level}</Typography>
        <Typography variant="h4" component="h3" sx={{ mt: 0.5, mb: 1.5 }}>{course.title}</Typography>
        <Typography
          variant="body2"
          color="text.secondary"
          sx={{ display: '-webkit-box', WebkitLineClamp: 3, WebkitBoxOrient: 'vertical', overflow: 'hidden', mb: 3 }}
        >
          {course.description}
        </Typography>
        <Stack direction="row" spacing={2} sx={{ mt: 'auto', color: 'text.secondary' }}>
          {course.duration && <Typography variant="caption">{course.duration}</Typography>}
          {course.lessons.length > 0 && (
            <Typography variant="caption">
              {course.lessons.length} {course.lessons.length === 1 ? 'lección' : 'lecciones'}
            </Typography>
          )}
        </Stack>
      </Box>
    </CardActionArea>
  </Card>
);

export default CourseCard;
