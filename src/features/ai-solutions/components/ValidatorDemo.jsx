import { Box, useMediaQuery } from '@mui/material';
import demoMp4 from '../assets/validador-demo.mp4';
import demoWebm from '../assets/validador-demo.webm';
import demoPoster from '../assets/validador-demo.jpg';

const ValidatorDemo = () => {
  const reduceMotion = useMediaQuery('(prefers-reduced-motion: reduce)', { noSsr: true });
  return (
    <Box
      component="video"
      key={reduceMotion ? 'static' : 'auto'}
      autoPlay={!reduceMotion}
      controls={reduceMotion}
      loop
      muted
      playsInline
      preload="metadata"
      poster={demoPoster}
      width={600}
      height={520}
      aria-label="Demostración del validador de ideas: un panel de agentes de IA responde a una idea de aplicación"
      sx={{
        display: 'block',
        width: '100%',
        height: 'auto',
        borderRadius: 3,
        border: '1px solid',
        borderColor: 'divider',
        boxShadow: 6,
      }}
    >
      <source src={demoWebm} type="video/webm" />
      <source src={demoMp4} type="video/mp4" />
    </Box>
  );
};

export default ValidatorDemo;
