import{p as i,a as t,r as c,i as d}from"./markdown-DJs9XJfj.js";const l=`---
draft: true
---
`,u=`---\r
title: Bienvenido a mi nuevo espacio\r
date: 2026-12-09\r
description: Por qué convertí mi portafolio en una plataforma para escribir, enseñar y conversar sobre desarrollo de software.\r
tags: [desarrollo, arquitectura, ia]\r
---\r
\r
Durante años mi portafolio fue una vitrina: una lista de proyectos, tecnologías y empleos. Funcionaba, pero se quedaba corto. Lo que más disfruto de mi trabajo no es solo construir software, sino **entender por qué funciona** y compartir ese aprendizaje con otras personas.\r
\r
Por eso este sitio cambia de forma. A partir de hoy será mi espacio para:\r
\r
- **Escribir artículos** sobre desarrollo de software, arquitectura de software e inteligencia artificial.\r
- **Publicar cursos** con lecciones prácticas, pensadas desde lo que he visto funcionar (y fallar) en producción.\r
- **Conversar** contigo: si tienes una duda, un proyecto o una idea, puedes [escribirme](/contacto).\r
\r
## Qué puedes esperar\r
\r
Voy a escribir sobre problemas reales: cómo diseñar una API que no te persiga dentro de seis meses, qué decisiones de arquitectura conviene tomar temprano y cómo aprovechar la inteligencia artificial en el día a día sin perder el criterio técnico. Sin recetas mágicas, con contexto y con código.\r
\r
> La mejor forma de aprender algo a fondo es intentar explicarlo con claridad.\r
\r
Gracias por pasar por aquí. Si quieres saber más de mi recorrido, empieza por mi [historia](/sobre-mi).\r
`,p=Object.assign({"/src/content/blog/2026-12-02-errores-comunes-microservicios.md":l,"/src/content/blog/2026-12-09-bienvenida.md":u}),o=Object.entries(p).map(([e,a])=>{const{data:r,body:s}=i(a),n=r.slug??t(e).replace(/^\d{4}-\d{2}-\d{2}-/,"");return{slug:n,title:r.title??n,date:String(r.date??""),description:r.description??"",tags:r.tags??[],draft:!!r.draft,body:s,minutes:c(s)}}).filter(d).sort((e,a)=>a.date.localeCompare(e.date)),g=()=>o,f=e=>o.find(a=>a.slug===e),b=()=>[...new Set(o.flatMap(e=>e.tags))].sort();export{b as a,f as b,g};
