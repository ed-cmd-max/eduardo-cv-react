# Eduardo Céspedes · Portafolio profesional

Portafolio bilingüe de desarrollo de software creado con **React 19, Vite 7 y CSS**. Reúne proyectos, experiencia profesional y tecnologías en una interfaz adaptable a móviles.

[GitHub](https://github.com/ed-cmd-max) · [LinkedIn](https://www.linkedin.com/in/eduardo-c%C3%A9spedes-3a2957323)

![Portada del portafolio](docs/portada.png)

## Características

- Diseño responsive para escritorio, tablet y teléfono.
- Español e inglés con preferencia de idioma persistente.
- Proyectos con filtros por categoría y detalles interactivos.
- Trayectoria profesional con responsabilidades y tecnologías.
- Animaciones que respetan la preferencia de movimiento reducido.
- Recursos estáticos y compilación lista para Cloudflare Pages.

## Vista de proyectos

![Tarjetas de proyectos](docs/proyectos.png)

Las capturas de Taewoong y Bienestar provienen de sus proyectos. Las vistas de otros proyectos se identifican como ilustraciones.

## Tecnologías

| Herramienta | Función |
| --- | --- |
| React 19 | Componentes e interacción |
| Vite 7 | Desarrollo y compilación |
| JavaScript | Lógica y contenido |
| CSS | Diseño adaptable y animaciones |
| Cloudflare Pages | Alojamiento de archivos estáticos |

## Ejecutar en local

Requisitos: Node.js 20.19+ o 22.12+ y npm.

```bash
git clone https://github.com/ed-cmd-max/eduardo-cv-react.git
cd eduardo-cv-react
npm ci
npm run dev
```

Abre la dirección indicada por Vite en la terminal.

### Compilar y previsualizar

```bash
npm run build
npm run preview
```

La versión de producción se genera en `dist/`.

## Estructura

```text
src/
  components/       Componentes de la interfaz
  data/projects.js  Proyectos y tecnologías
  content.js        Textos en español e inglés
  styles.css        Estilos y diseño adaptable
  App.jsx           Composición principal
public/
  projects/         Capturas de proyectos
  profile-illustration.svg
docs/               Imágenes del README
```

## Personalizar

- Edita `src/data/projects.js` para actualizar proyectos y tecnologías.
- Modifica `src/content.js` para cambiar los textos.
- Ajusta `src/components/Profile.jsx` para actualizar la experiencia y los enlaces.
- Reemplaza la ilustración en `public/profile-illustration.svg` según tus preferencias.

Esta versión del repositorio utiliza una ilustración de perfil. Los documentos personales, la fotografía y el correo de contacto quedan fuera del repositorio.

## Publicar en Cloudflare Pages

Ejecuta `npm run build` y sube el contenido de `dist/` mediante carga directa. Para un proyecto nuevo con integración Git, usa `npm run build` como comando de compilación y `dist` como directorio de salida.

Consulta la [guía oficial de integración Git](https://developers.cloudflare.com/pages/configuration/git-integration/).

---

## English

A responsive, bilingual software developer portfolio built with React and Vite. It features filterable projects, professional experience and technical skills. Run `npm ci` and `npm run dev` to start locally. Use `npm run build` to generate the static production files in `dist/`.
