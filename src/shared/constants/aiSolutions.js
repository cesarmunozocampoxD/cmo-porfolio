import ForumOutlinedIcon from '@mui/icons-material/ForumOutlined';
import Inventory2OutlinedIcon from '@mui/icons-material/Inventory2Outlined';
import InsightsIcon from '@mui/icons-material/Insights';
import SmartToyOutlinedIcon from '@mui/icons-material/SmartToyOutlined';
import IntegrationInstructionsOutlinedIcon from '@mui/icons-material/IntegrationInstructionsOutlined';

export const IDEA_VALIDATOR_URL = 'https://validador-ideas.fly.dev';

export const aiSolutions = [
  {
    icon: ForumOutlinedIcon,
    title: 'Asistentes y chats personalizados',
    description:
      'Un asistente conversacional que responde con la información de tu negocio: catálogo, políticas, preguntas frecuentes y documentos internos. Puede atender a tus clientes en tu sitio web o en tus canales de mensajería, o ayudar a tu equipo a encontrar respuestas en segundos.',
    highlights: [
      'Atención a clientes a cualquier hora',
      'Respuestas basadas en tus documentos',
      'Integración en web y mensajería',
      'Paso a una persona cuando hace falta',
    ],
  },
  {
    icon: Inventory2OutlinedIcon,
    title: 'Análisis automático de inventario',
    description:
      'Conecto tus datos de inventario para detectar productos con poco movimiento, anticipar faltantes y sugerir cuándo y cuánto reabastecer. Recibes alertas y resúmenes claros en lugar de revisar hojas de cálculo a mano.',
    highlights: [
      'Alertas de existencias bajas',
      'Productos sin rotación',
      'Sugerencias de reabastecimiento',
      'Reportes automáticos',
    ],
  },
  {
    icon: InsightsIcon,
    title: 'Análisis y pronóstico de ventas',
    description:
      'Convierto tu historial de ventas en información útil: tendencias, temporadas, productos y clientes que más aportan, y pronósticos para planear compras y metas. Además, puedes hacerle preguntas a tus datos en lenguaje natural, como «¿qué fue lo que más vendimos en noviembre?».',
    highlights: [
      'Tableros e informes',
      'Pronóstico de demanda',
      'Preguntas en lenguaje natural',
      'Segmentación de clientes',
    ],
  },
  {
    icon: SmartToyOutlinedIcon,
    title: 'Agentes y automatización de procesos',
    description:
      'Agentes de IA que realizan tareas de varios pasos: clasificar correos y solicitudes, extraer datos de facturas y documentos, preparar cotizaciones o reportes y registrarlos en tus sistemas. Tú defines las reglas y los puntos donde una persona revisa antes de continuar.',
    highlights: [
      'Clasificación de correos y solicitudes',
      'Extracción de datos de documentos',
      'Integración con tus sistemas',
      'Revisión humana donde importa',
    ],
  },
  {
    icon: IntegrationInstructionsOutlinedIcon,
    title: 'IA dentro de tus aplicaciones',
    description:
      'Si ya tienes un sistema o una aplicación, le agrego capacidades de IA mediante modelos de lenguaje: búsqueda inteligente, resúmenes, generación de contenido o recomendaciones, con criterios de calidad, costo y seguridad.',
    highlights: [
      'Modelos de lenguaje por API',
      'Búsqueda semántica',
      'Resúmenes y generación de contenido',
      'Control de costos',
    ],
  },
];

export const aiProcess = [
  {
    title: 'Diagnóstico',
    description:
      'Platicamos sobre tu negocio, tus procesos y tus datos para identificar dónde la IA puede aportar más. Al final tienes una propuesta concreta con alcance, tiempos y costos.',
  },
  {
    title: 'Prototipo',
    description:
      'Construyo una primera versión enfocada en un caso de uso para que la pruebes con datos reales y confirmes que resuelve el problema antes de invertir más.',
  },
  {
    title: 'Implementación',
    description:
      'Llevo la solución a producción, la integro con tus herramientas y capacito a tu equipo para que la use con confianza.',
  },
];

export default aiSolutions;
