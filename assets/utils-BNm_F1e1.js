import{p as t,b as c,i as d,a as u,r as p}from"./markdown-DJs9XJfj.js";import{a as m}from"./index-CrtkyYxn.js";const g=`---\r
title: Código limpio y arquitectura\r
level: Avanzado\r
duration: 7 horas\r
status: proximamente\r
order: 4\r
description: Principios SOLID, patrones de diseño y arquitectura hexagonal para crear código mantenible y comprobable a escala.\r
topics: [Principios SOLID, Patrones de diseño, Arquitectura hexagonal, TDD]\r
---\r
\r
## Lo que aprenderás\r
\r
- Aplicar SOLID con ejemplos reales, no de libro.\r
- Separar el dominio de la infraestructura con arquitectura hexagonal.\r
- Escribir pruebas que te den confianza para cambiar el código.\r
`,b=`---\r
title: IA para desarrolladores\r
level: Intermedio\r
status: proximamente\r
order: 3\r
description: Integra modelos de lenguaje en tus aplicaciones y usa la IA en tu día a día como desarrollador, con criterio técnico y buenas prácticas.\r
topics: [Modelos de lenguaje (LLM), Integración por API, Prompts y evaluación, IA en el flujo de desarrollo]\r
---\r
\r
## Lo que aprenderás\r
\r
- Entender qué pueden y qué no pueden hacer los modelos de lenguaje.\r
- Integrar un modelo de lenguaje en una aplicación mediante su API.\r
- Escribir instrucciones claras y evaluar la calidad de las respuestas.\r
- Usar asistentes de IA para programar, revisar y documentar código sin perder el control técnico.\r
- Cuidar costos, privacidad y seguridad al llevar la IA a producción.\r
\r
## Para quién es\r
\r
Para desarrolladores que ya construyen aplicaciones y quieren incorporar la inteligencia artificial con bases sólidas, más allá de la moda.\r
`,v=`---\r
title: Microservicios con Spring Boot\r
level: Intermedio\r
duration: 8 horas\r
status: disponible\r
order: 1\r
description: Construye microservicios listos para producción con Java y Spring Boot, incluyendo APIs REST, seguridad, contenedores y despliegue en la nube.\r
topics: [APIs REST, Spring Security, Docker, Despliegue en GCP]\r
---\r
\r
## Lo que aprenderás\r
\r
- Diseñar APIs REST claras, versionadas y fáciles de mantener.\r
- Estructurar un servicio de Spring Boot por dominio, no por capas técnicas.\r
- Proteger tus endpoints con Spring Security y tokens JWT.\r
- Empaquetar el servicio en una imagen de Docker optimizada.\r
- Desplegarlo en Google Cloud Run con configuración por entorno.\r
\r
## Para quién es\r
\r
Para desarrolladores que ya programan en Java y quieren dar el salto a servicios que se despliegan y operan en la nube. No necesitas experiencia previa con microservicios.\r
`,y=`---\r
title: React para desarrolladores backend\r
level: Principiante\r
duration: 6 horas\r
status: disponible\r
order: 2\r
description: Un curso práctico de React pensado para quienes vienen del backend. Crea componentes reales y conéctalos con tus propias APIs.\r
topics: [Hooks de React, Gestión de estado, Integración de APIs, Componentes de MUI]\r
---\r
\r
## Lo que aprenderás\r
\r
- Pensar la interfaz como componentes y estado.\r
- Usar los hooks esenciales: \`useState\`, \`useEffect\` y hooks propios.\r
- Consumir APIs REST con manejo de carga y errores.\r
- Construir interfaces rápidas con Material UI.\r
`,_=`---\r
title: Introducción al curso\r
module: Fundamentos\r
duration: 10 min\r
---\r
\r
Bienvenido. En este curso vamos a construir, paso a paso, un microservicio real con **Java y Spring Boot**, desde el primer endpoint hasta su despliegue en la nube.\r
\r
## Cómo está organizado\r
\r
1. **Fundamentos**: qué es (y qué no es) un microservicio, y cuándo conviene usarlo.\r
2. **APIs REST**: diseño de recursos, validación y manejo de errores.\r
3. **Seguridad**: autenticación y autorización con Spring Security.\r
4. **Contenedores y nube**: Docker, configuración por entorno y despliegue en GCP.\r
\r
## Lo que necesitas\r
\r
- Java 21 y un IDE como IntelliJ IDEA o VS Code.\r
- Docker instalado en tu equipo.\r
- Ganas de romper cosas y entender por qué se rompen.\r
\r
Cada lección incluye código que puedes ejecutar. Si te atoras en algún punto, [escríbeme](/contacto?asunto=course).\r
`,I=`---
draft: true
---
`,f=`---
draft: true
---
`,q=Object.assign({"/src/content/courses/codigo-limpio-arquitectura/course.md":g,"/src/content/courses/ia-para-desarrolladores/course.md":b,"/src/content/courses/microservicios-spring-boot/course.md":v,"/src/content/courses/react-para-backend/course.md":y}),P=Object.assign({"/src/content/courses/microservicios-spring-boot/01-introduccion.md":_,"/src/content/courses/microservicios-spring-boot/02-que-es-un-microservicio.md":I,"/src/content/courses/microservicios-spring-boot/03-primer-endpoint.md":f}),i={};Object.entries(P).forEach(([r,n])=>{const{data:e,body:a}=t(n);if(!d(e))return;const o=u(r),s=c(r);(i[s]??(i[s]=[])).push({slug:o.replace(/^\d+-/,""),order:o,title:e.title??o,module:e.module??"Lecciones",duration:e.duration??"",description:e.description??"",draft:!!e.draft,body:a,minutes:p(a)})});Object.values(i).forEach(r=>r.sort((n,e)=>n.order.localeCompare(e.order)));const l=Object.entries(q).map(([r,n])=>{const{data:e,body:a}=t(n),o=c(r);return{slug:o,title:e.title??o,level:e.level??"Intermedio",duration:e.duration??"",description:e.description??"",topics:e.topics??[],status:e.status==="disponible"?"disponible":"proximamente",order:e.order??99,enrollUrl:e.enrollUrl??null,draft:!!e.draft,body:a,lessons:i[o]??[]}}).filter(d).sort((r,n)=>r.order-n.order),C=()=>l,E=r=>l.find(n=>n.slug===r),h=r=>r.reduce((n,e,a)=>{const o=n.at(-1),s={...e,number:a+1};return o&&o.module===e.module?o.lessons.push(s):n.push({module:e.module,lessons:[s]}),n},[]),D={disponible:"Disponible",proximamente:"Próximamente"},j=r=>r.enrollUrl?{href:r.enrollUrl,target:"_blank",rel:"noreferrer"}:{component:m,to:`/contacto?asunto=course&curso=${encodeURIComponent(r.title)}`};export{D as S,E as a,h as b,j as e,C as g};
