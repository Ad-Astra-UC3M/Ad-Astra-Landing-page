# Tu primera vuelta por la web de Ad Astra

Esta guía te ayuda a entender qué construye la web pública de Ad Astra UC3M, cómo se recorre y en qué archivo empezar antes de tocar código. Está contrastada con el código del repositorio a **19 de diciembre de 2026**. Describe lo que existe en el proyecto; no verifica el estado de servicios externos (como Tally) ni el despliegue en producción.

Las ilustraciones sirven como referencia visual rápida para recordar responsabilidades; el orden exacto de las secciones y las rutas activas está en las tablas del texto.

---

## 1. Qué resuelve la web

Ad Astra UC3M reúne a estudiantes alrededor de proyectos aeroespaciales. Cuando alguien abre la web por primera vez, debería poder responder en pocos segundos a tres preguntas: quiénes somos, qué construimos y cómo puede unirse o colaborar.

![Ilustración de un plano transformándose en una pieza al doblarlo: aprender haciendo.](../../assets/ad-astra-illustrations/01-learning-by-building.png)

Al escribir textos o añadir contenido, distingue siempre entre **objetivo**, **diseño**, **simulación** y **resultado comprobado**. Un render o una ilustración conceptual de un cohete no acreditan que esa pieza se haya fabricado o volado.

![Ilustración de estructura, electrónica y código unidos para formar un mismo proyecto.](../../assets/ad-astra-illustrations/02-connected-disciplines.png)

Igual que en los proyectos aeroespaciales se mezclan mecánica, electrónica y software, el repositorio separa capas concretas: composición de páginas, componentes reutilizables, navegación, datos y recursos gráficos.

Antes de cambiar la jerarquía o los colores de una sección, consulta [PRODUCT.md](../../PRODUCT.md) (propósito y públicos) y [DESIGN.md](../../DESIGN.md) (paleta, tipografía y reglas visuales). Ten presente un matiz abierto: `PRODUCT.md` da mucha prioridad a patrocinadores y colaboradores, mientras que la interfaz actual da gran protagonismo a «Únete». Si propones reordenar llamadas a la acción, ten en cuenta ambos objetivos.

---

## 2. Una portada larga compuesta por ocho secciones

![Ilustración de una página desplegada en acordeón: HomePage reúne las secciones del recorrido.](../../assets/ad-astra-illustrations/03-landing-page-structure.png)

[HomePage.jsx](../../src/routes/home/HomePage.jsx) ensambla la portada apilando ocho bloques independientes en orden vertical. Si quieres cambiar el orden de la portada, editas `HomePage.jsx`; si quieres modificar el contenido o el diseño de un bloque, entras en su archivo dentro de [src/routes/home/sections](../../src/routes/home/sections).

| Orden | Componente | Qué aporta al recorrido |
| :--- | :--- | :--- |
| 1 | `HeroSection` | Portada inicial con la Tierra 3D interactiva y accesos principales. |
| 2 | `AboutUsPreviewSection` | Presentación de la asociación y enfoque práctico. |
| 3 | `ProjectsPreviewSection` | Tarjetas de proyectos y apertura del diálogo con el detalle de cada uno. |
| 4 | `TeamPreviewSection` | Introducción al equipo y acceso a `/team`. |
| 5 | `TechnicalAreasSection` | Áreas técnicas que conectan los distintos proyectos. |
| 6 | `CompetitionsTimelineSection` | Línea temporal de hitos y competiciones. |
| 7 | `SponsorsPreviewSection` | Propuesta para patrocinadores y acceso al correo de contacto. |
| 8 | `JoinCTASection` | Cierre de la portada con llamadas a unirse y colaborar. |

Todas las rutas comparten un envoltorio común en [RootLayout.jsx](../../src/components/layout/RootLayout.jsx). Ese layout monta `<SeoManager />` (títulos y metadatos por ruta), `<Navbar />`, `<main><Outlet /></main>` (donde React Router pinta la página activa), `<Footer />` y `<ScrollRestoration />`. En las vistas enfocadas (`/join`, `/space-forum` y `/unirse-whatsapp`) oculta `<Navbar />` y `<Footer />`. El componente `<BootcampLeadPopup />` solo se monta en `/`.

---

## 3. Cómo navega un visitante y qué rutas existen

![Ilustración del detalle de un proyecto sobre el mapa de inicio, junto a los caminos hacia inscripción y correo.](../../assets/ad-astra-illustrations/04-visitor-journeys-v2.png)

Los cuatro recorridos principales de la web se reparten así en el código:

| Intención | Qué ocurre al navegar | Dónde mirarlo |
| :--- | :--- | :--- |
| Explorar proyectos | `/#projects` baja a las tarjetas. Al abrir un proyecto (por ejemplo, SIGMA), la URL pasa a `/?project=sigma#projects` y se abre un diálogo sobre la portada. Al cerrarlo vuelve a `/#projects` con `replace: true`. | [ProjectsPreviewSection.jsx](../../src/routes/home/sections/ProjectsPreviewSection.jsx), [ProjectDialog.jsx](../../src/routes/home/components/ProjectDialog.jsx) y [projectsPreviewData.js](../../src/routes/home/sections/projectsPreviewData.js). |
| Conocer al equipo y crear avatar | `/team` abre la página del equipo con carrusel de miembros y el banner de Avatar Studio (`https://avatar.adastrauc3m.es/`). | [TeamPage.jsx](../../src/routes/team/TeamPage.jsx), [teamData.js](../../src/routes/team/teamData.js) y [AvatarStudioBanner.jsx](../../src/components/avatar/AvatarStudioBanner.jsx). |
| Inscribirse o acudir a un evento | `/join` y `/space-forum` cargan formularios incrustados de Tally a pantalla completa sin barra ni pie. | [siteLinks.js](../../src/data/siteLinks.js), [JoinPage.jsx](../../src/routes/join/JoinPage.jsx) y [SpaceForumPage.jsx](../../src/routes/space-forum/SpaceForumPage.jsx). |
| Colaborar como sponsor | Los botones abren un `mailto:` con asunto y cuerpo predefinidos hacia `partnerships@adastrauc3m.es`. | `getSponsorEmailLink()` en [siteLinks.js](../../src/data/siteLinks.js). |

### Mapa completo de rutas activas

La única fuente de verdad para saber qué página se monta en cada URL es [src/app/router.jsx](../../src/app/router.jsx):

| Ruta | Qué hace el router |
| :--- | :--- |
| `/` | Monta `HomePage`. Acepta `?project=sigma`, `ascend-a4` o `jet-engine` para abrir directamente el detalle de un proyecto. |
| `/projects` | Redirige a `/#projects`. |
| `/projects/sigma`, `/projects/ascend-a4`, `/projects/jet-engine` | Redirigen a `/?project=<slug>#projects`. |
| `/projects/rocket-a4` | Alias heredado que redirige a `/?project=ascend-a4#projects`. |
| `/team` | Monta `TeamPage` (equipo y banner de Avatar Studio). |
| `/join` | Monta `JoinPage` (iframe de Tally `b5ob9g`, sin `Navbar` ni `Footer`). |
| `/space-forum` | Monta `SpaceForumPage` (iframe de Tally `Z92rJ5`, sin `Navbar` ni `Footer`). |
| `/unirse-whatsapp` | Monta `WhatsAppJoinPage`, vista compacta preparada para incrustar sin `Navbar` ni `Footer`. |
| `/sponsors` | Redirige a `/#sponsors`. |
| `/bootcamp` | Monta `BootcampPage` (agradecimiento, agenda y descarga de calendario). Ver esta URL no certifica por sí sola que alguien haya completado un formulario. |
| `/bootcamp/politica-de-privacidad`, `/privacidad`, `/politica-de-privacidad-asociados`, `/inscripcion/politica-de-privacidad` | Montan las políticas de privacidad correspondientes. |
| `/404` y `*` | Montan `ErrorPage` (también configurada como `errorElement` en la ruta raíz). |

*Nota sobre archivos no montados:* en `src/routes/projects/` y `src/routes/sponsors/` siguen existiendo páginas sueltas (`SigmaPage.jsx`, `RocketA4Page.jsx`, `JetEnginePage.jsx`, `SponsorsPage.jsx`) que el router **no** monta hoy. Comprueba siempre `router.jsx` antes de asumir que un archivo está publicado.

### Integraciones con Tally

Actualmente hay tres integraciones separadas de Tally en el código:

1. `/join` incrusta el formulario `b5ob9g` ([JoinPage.jsx](../../src/routes/join/JoinPage.jsx)).
2. `/space-forum` incrusta el formulario `Z92rJ5` ([SpaceForumPage.jsx](../../src/routes/space-forum/SpaceForumPage.jsx)).
3. En la portada (`/`), [BootcampLeadPopup.jsx](../../src/components/BootcampLeadPopup.jsx) carga el script de Tally y abre el modal `Y56oO0` al superar el 30 % de scroll o al entrar con `?utm_source=qr`, guardando `bootcamp-lead-popup-seen` en `sessionStorage` para no repetirlo en la misma sesión.

Cualquier redirección posterior al envío de un formulario se configura en el panel de Tally, no en este repositorio.

---

## 4. Dónde vive cada responsabilidad

![Ilustración de un archivador con secciones en routes, UI compartida, datos y recursos.](../../assets/ad-astra-illustrations/05-repository-map.png)

La ejecución sigue siempre la misma cadena: `index.html` → `src/main.jsx` → `src/app/router.jsx` → `RootLayout.jsx` → vista activa en `<Outlet />`.

```text
src/
  main.jsx                         Punto de entrada: monta React, index.css y RouterProvider
  index.css                        Tailwind CSS v4 (@import "tailwindcss") y tokens @theme
  app/router.jsx                   Rutas, redirecciones y pantalla de error
  components/
    avatar/                        AvatarStudioBanner, FaceMarquee y su CSS
    brand/                         Wordmark animado
    layout/                        Navbar, NavDropdown, Footer y RootLayout
    seo/                           SeoManager (títulos, meta tags y noindex)
    ui/                            Botones, carrusel, timeline, iconos y utilidades UI
    BootcampLeadPopup.jsx          Popup de Tally para la portada
    ErrorPage.jsx                  Página 404 y gestión de errores del router
    RocketFlappyGame.jsx           Minijuego embebido en la vista de error
    WhatsAppGroupButton.jsx        Botón reutilizable de acceso a WhatsApp
  data/
    siteLinks.js                   Rutas de sección, enlaces de proyectos, redes y correo de sponsors
    navItems.js                    Estructura del menú superior
  routes/
    home/
      HomePage.jsx                 Composición de las 8 secciones de la portada
      sections/                    Bloques de portada y projectsPreviewData.js
      components/                  ProjectDialog y escena 3D de la Tierra (earth/)
    team/                          TeamPage, TeamCarrusel y teamData.js
    join/                          Formulario Tally de inscripción
    space-forum/                   Formulario Tally de Space Forum
    bootcamp/                      Confirmación, calendario y política del Bootcamp
    asociados/                     Política de privacidad de asociados
    inscripcion/                   Política de privacidad de inscripción
    privacidad/                    Política de privacidad de actividades
    whatsapp/                      Vista compacta para incrustar
  assets/                          Imágenes, vídeos y fuentes importados desde JS/CSS
public/                            Archivos servidos directamente por URL (texturas, .ics, etc.)
docs/                              Guías internas y documentación de componentes
assets/ad-astra-illustrations/     Ilustraciones de esta guía (no se cargan en la web pública)
```

### Guía rápida: «Quiero cambiar…»

| Qué quieres tocar | Empieza por aquí |
| :--- | :--- |
| Orden de secciones en la portada | [HomePage.jsx](../../src/routes/home/HomePage.jsx) |
| Texto de «Sobre nosotros» | [AboutUsPreviewSection.jsx](../../src/routes/home/sections/AboutUsPreviewSection.jsx) |
| Datos de un proyecto o su diálogo | [projectsPreviewData.js](../../src/routes/home/sections/projectsPreviewData.js) y [ProjectDialog.jsx](../../src/routes/home/components/ProjectDialog.jsx) |
| Página del equipo o banner de avatares | [TeamPage.jsx](../../src/routes/team/TeamPage.jsx), [teamData.js](../../src/routes/team/teamData.js) y [AvatarStudioBanner.jsx](../../src/components/avatar/AvatarStudioBanner.jsx) |
| Enlaces compartidos o correo de sponsors | [siteLinks.js](../../src/data/siteLinks.js) |
| Opciones de la barra superior | [navItems.js](../../src/data/navItems.js) y [Navbar.jsx](../../src/components/layout/Navbar.jsx) |
| Botón compartido | [Button.jsx](../../src/components/ui/Button.jsx) y [buttonStyles.js](../../src/components/ui/buttonStyles.js) (existe también `Button2.jsx`; comprueba cuál importa cada sección) |
| Colores, fuentes o tokens de Tailwind v4 | [index.css](../../src/index.css) (no hay `tailwind.config.js`), contrastando con [DESIGN.md](../../DESIGN.md) |
| Títulos de pestaña o etiquetas `noindex` | [SeoManager.jsx](../../src/components/seo/SeoManager.jsx) |
| Escena 3D de la Tierra | [components/earth/README.md](../../src/routes/home/components/earth/README.md) y [HeroSection.jsx](../../src/routes/home/sections/HeroSection.jsx) |
| Una ruta nueva o redirección | [router.jsx](../../src/app/router.jsx) y su carpeta en `src/routes/` |

---

## 5. Arrancar el proyecto y probar tu primer cambio

El repositorio usa **React 19**, **Vite 8**, **Tailwind CSS v4** (`@tailwindcss/vite`), **React Router 8**, **Motion**, **Three.js / React Three Fiber** y **Oxlint**. No hace falta tocar nada de 3D para modificar textos, enlaces o secciones normales.

Abre la carpeta `Ad-Astra-Landing-page` en Visual Studio Code y usa su terminal integrada. Vite 8 requiere **Node `^20.19.0` o `>=22.12.0`** (Node 22 LTS o 24 funciona bien):

```bash
node --version
npm --version
npm ci
npm run dev
```

Abre en el navegador la URL que imprima Vite (normalmente `http://localhost:5173/`). Usa `npm ci` la primera vez o cuando cambie `package-lock.json`; en sesiones siguientes basta con `npm run dev`.

### Flujo recomendado para tu primer cambio

No trabajes directamente sobre `main`. Crea siempre una rama desde `main` actualizada:

1. Comprueba el estado inicial con `git status --short` y crea una rama nueva (`git switch -c feat/mi-prueba`).
2. Haz un cambio pequeño y acotado (por ejemplo, practicar en local sobre [AboutUsPreviewSection.jsx](../../src/routes/home/sections/AboutUsPreviewSection.jsx), o abordar una de las *issues* iniciales abiertas en GitHub como `#3`, `#5` o `#6`).
3. Comprueba el resultado en el navegador tanto en escritorio (`1280 px`) como en móvil (`360 px` desde `F12`) y recorre con `Tab` e `Intro` los controles que hayas tocado.
4. Revisa exactamente qué líneas cambiaron con `git diff`.
5. Lanza las comprobaciones automáticas definidas en [package.json](../../package.json):

```bash
npm run lint
npm run build
npm run preview
```

`npm run lint` pasa **Oxlint**, `npm run build` genera la compilación final en `dist/` y `npm run preview` te permite comprobar esa compilación en local. El repositorio no tiene todavía un comando `npm test`, por lo que la prueba manual en escritorio, móvil y teclado es obligatoria antes de abrir una Pull Request.

---

## 6. Cómo mantener esta guía al día

Si cambias el orden de `HomePage.jsx`, añades o retiras una ruta en `router.jsx`, cambias un formulario de Tally o reorganizas carpetas en `src/`, actualiza la tabla correspondiente en este documento en la misma Pull Request.
