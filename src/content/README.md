# Contenido

Todo lo que se publica en el sitio vive aquí, en Markdown. Al hacer `npm run deploy` se publica.

## Artículos (`blog/`)

Un archivo por artículo: `AAAA-MM-DD-slug.md`. La URL será `/blog/slug`.

Los tres temas de la portada enlazan a las etiquetas `desarrollo`, `arquitectura` e `ia`
(definidas en `src/shared/constants/topics.js`): usa al menos una para que el artículo aparezca ahí.

```md
---
title: Título del artículo
date: 2026-12-09
description: Resumen de una o dos líneas (se ve en listados y buscadores).
tags: [arquitectura, java]
draft: true   # opcional: visible en `npm run dev`, oculto en producción
---

Contenido en Markdown…
```

## Cursos (`courses/<slug>/`)

- `course.md`: ficha del curso. Campos: `title`, `level` (Principiante | Intermedio | Avanzado),
  `duration`, `status` (`disponible` | `proximamente`), `order`, `description`, `topics`,
  `enrollUrl` (opcional: enlace externo de inscripción; si falta, el botón lleva a Contacto).
  El cuerpo se muestra en la página del curso.
- `NN-slug.md`: cada lección, ordenadas por el prefijo numérico. Campos: `title`, `module`
  (agrupa lecciones en el temario), `duration`, `draft`.

## Imágenes

Ponlas en `public/` (por ejemplo `public/blog/mi-imagen.png`) y enlázalas como
`![Descripción](/blog/mi-imagen.png)`.
