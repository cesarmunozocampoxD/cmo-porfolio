import { Link as RouterLink } from 'react-router-dom';

export const STATUS_LABEL = { disponible: 'Disponible', proximamente: 'Próximamente' };

export const enrollProps = (course) =>
  course.enrollUrl
    ? { href: course.enrollUrl, target: '_blank', rel: 'noreferrer' }
    : { component: RouterLink, to: `/contacto?asunto=course&curso=${encodeURIComponent(course.title)}` };
