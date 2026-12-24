# Proceso y herramientas — cmo-porfolio (CMO Labs)

Guía operativa del portafolio: qué hay que tener instalado, qué cuentas intervienen y cómo va un
cambio desde la idea hasta producción. El validador de ideas es un repositorio aparte y tiene su
propia guía en `validador-ideas/docs/PROCESO.md`.

- Sitio: https://cesarmunozocampoxD.github.io/cmo-porfolio/
- Repositorio: `cesarmunozocampoxD/cmo-porfolio`

## Herramientas

### En la computadora

| Herramienta | Para qué |
| --- | --- |
| Node.js 20 o 22+ con npm | Instalar dependencias, servidor de desarrollo, compilar y desplegar. `package.json` no fija `engines`; el mínimo lo ponen react-router-dom 7 (Node 20) y Vite 6 (no admite Node 21) |
| Git | Ramas, commits y la publicación a `gh-pages` |
| GitHub CLI (`gh`) | Abrir y revisar PRs desde la terminal (opcional; también se puede desde la web) |
| Editor con ESLint | El único chequeo automático del código es `npm run lint` |

No hay TypeScript, pruebas ni typecheck en este repositorio.

### Dependencias del proyecto

React 19, Vite 6, MUI 7 (con Emotion y styled-components), react-router-dom 7, react-markdown para el
contenido, `@emailjs/browser` para el formulario y `gh-pages` para publicar. Las versiones exactas
están en `package.json`.

### Cuentas y servicios

| Servicio | Uso | Qué se configura |
| --- | --- | --- |
| GitHub | Código, issues, PRs, Actions y hospedaje (Pages, rama `gh-pages`) | Secreto `CLAUDE_CODE_OAUTH_TOKEN` para el loop de agentes |
| EmailJS | Envío del formulario de contacto desde el navegador | Servicio, plantilla (`{{name}}`, `{{email}}`, `{{subject}}`, `{{message}}`) y clave pública. Modo de API en **Hybrid**, porque el validador usa la misma plantilla desde su servidor |
| Google reCAPTCHA v2 (casilla) | Anti-spam del formulario (opcional) | Site Key en `.env.local`; Secret Key solo en la plantilla de EmailJS |
| `DMCSoftMX/agent-loop` | Motor de los workflows (specify, plan, implement, review, gates, CI) | Versión fijada en `.github/workflows/loop.yml` |

### Variables de entorno

Se copian de `.env.example` a `.env.local` (no se sube al repositorio):

```env
VITE_EMAILJS_SERVICE_ID=
VITE_EMAILJS_TEMPLATE_ID=
VITE_EMAILJS_PUBLIC_KEY=
VITE_RECAPTCHA_SITE_KEY=   # opcional
```

Las variables `VITE_*` se incrustan **al compilar**. Como el despliegue se hace desde esta
computadora, `.env.local` tiene que existir aquí en el momento de `npm run deploy`.

## Proceso

### 1. Preparar el entorno (una vez)

```bash
git clone https://github.com/cesarmunozocampoxD/cmo-porfolio.git
cd cmo-porfolio
npm ci
cp .env.example .env.local   # y llenar los valores
```

### 2. Desarrollo local

```bash
npm run dev      # http://localhost/cmo-porfolio/ (puerto 80)
npm run lint
npm run build    # genera dist/
npm run preview  # sirve dist/ para revisarlo
```

- Artículos y cursos son Markdown con frontmatter en `src/content/` (ver su README).
  `draft: true` solo se ve en desarrollo y se elimina del build.
- Los cursos están ocultos del sitio a propósito hasta tener contenido; las rutas `/cursos` siguen
  activas.

### 3. Ramas

| Rama | Papel |
| --- | --- |
| `develop` | Integración y rama por defecto. Todos los PRs van aquí |
| `main` | Producción. Solo se actualiza con un PR de release desde `develop` |
| `gh-pages` | Lo que sirve GitHub Pages. La escribe `npm run deploy`; no se edita a mano |

Las ramas de trabajo salen de `develop` (`feat/...`, `chore/...`).

### 4. De la idea al PR

Hay dos caminos:

**Con el loop de agentes (trabajo no trivial)**

1. Crear el issue (plantillas `task` o `bug`).
2. Etiqueta `specify` → el agente publica la spec como comentario `<!-- agent-spec:N -->`.
   Editar ese comentario es aprobar o corregir la intención.
3. Opcional, para trabajo pesado: etiqueta `plan` → comentario de diseño `<!-- agent-plan:N -->`.
4. Etiqueta `claude-implement` → el agente implementa, guarda el pin `.specs/N.ref` y abre el PR
   contra `develop`. Sin spec ni etiqueta `no-spec`, se detiene.
5. También se puede pedir algo puntual mencionando `@claude` en un issue o PR.

Cambios pequeños y obvios: etiqueta `no-spec` y directo a `claude-implement`.

**A mano**

Rama desde `develop`, cambios, `npm run lint`, commit y PR contra `develop` usando la plantilla.

### 5. Chequeos del PR

Corren solos al abrir el PR o al llegar un commit:

| Check | Qué valida |
| --- | --- |
| `ci` (job `validate`) | `npm ci`, lint y build |
| `review` | Revisión automática del código |
| `pr-gate` | Que las casillas marcadas como *(required)* en la descripción estén marcadas |
| `spec-guard` | Que la spec no haya cambiado después de escribir el código (compara el hash de `.specs/N.ref`) |

`pr-gate` solo lee la descripción al abrir el PR o al llegar un commit: editarla después o
re-ejecutar el job no la vuelve a leer. Conviene dejar las casillas bien desde la creación. En PRs
sin issue, la casilla de criterios de aceptación se marca con una nota de que el criterio fue el
pedido directo.

### 6. Release a producción

1. PR de `develop` a `main`.
2. `main` exige una revisión que el autor no puede darse a sí mismo; fusionar requiere permiso de
   administrador.

### 7. Despliegue

El despliegue es manual y sale de lo que haya en la carpeta local, no de GitHub.

```bash
git checkout main
git pull
git status            # debe estar limpio: no desplegar cambios sin commit
npm ci
npm run deploy        # compila (predeploy) y publica dist/ en gh-pages
```

Antes de publicar, comprobar que el build incluye la configuración de EmailJS (sin ella el formulario
solo abre `mailto:`):

```powershell
Select-String -Path dist\assets\*.js -Pattern "service_" -List
```

Ese comando es de PowerShell (Windows). En Git Bash, macOS o Linux:

```bash
grep -l "service_" dist/assets/*.js
```

Si no devuelve nada, falta `.env.local` o está incompleto.

Después de publicar: abrir el sitio, probar un enlace profundo (por ejemplo `/contacto`) y enviar un
mensaje de prueba desde el formulario.

### 8. Activar reCAPTCHA (solo la primera vez)

El orden importa: primero publicar el sitio con `VITE_RECAPTCHA_SITE_KEY`, y después activar
*Enable reCAPTCHA V2 verification* en la plantilla de EmailJS con la Secret Key. Al revés, los envíos
fallan.

## Notas

- La URL conserva `cmo-porfolio` a propósito, aunque el sitio se llame CMO Labs.
- `README.md` y `AGENTS.md` describen versiones anteriores del proyecto (React 18, MUI 5, Next.js);
  la referencia vigente es `CLAUDE.md` y esta guía.
- El botón de Soluciones IA enlaza al validador en https://validador-ideas.fly.dev.
