<p align="center">
  <a href="https://ailin-rutchle.vercel.app">
    <img src="https://readme-typing-svg.demolab.com?font=Space+Grotesk&weight=600&size=30&duration=2800&pause=1400&color=F4F1EA&background=101010&center=true&vCenter=true&width=760&height=78&lines=Ail%C3%ADn+Rutchle;Aplicaciones+web+enterprise." alt="Ailín Rutchle. Aplicaciones web enterprise." />
  </a>
</p>

<p align="center">
  <img src="https://readme-typing-svg.demolab.com?font=IBM+Plex+Mono&size=15&duration=3600&pause=800&color=C8C2B8&background=101010&center=true&vCenter=true&width=760&height=42&lines=Frontend+Developer;Angular+%C2%B7+React+%C2%B7+TypeScript;aplicaciones+enterprise" alt="Frontend Developer. Angular, React, TypeScript, aplicaciones enterprise." />
</p>

<p align="center">
  <a href="https://ailin-rutchle.vercel.app"><img alt="Sitio" src="https://img.shields.io/badge/sitio-ailin--rutchle.vercel.app-101010?style=flat-square" /></a>
  <a href="https://www.linkedin.com/in/ailin-rutchle/"><img alt="LinkedIn" src="https://img.shields.io/badge/LinkedIn-Ail%C3%ADn_Rutchle-0A66C2?style=flat-square&logo=linkedin&logoColor=white" /></a>
  <a href="https://github.com/Ailin09"><img alt="GitHub" src="https://img.shields.io/badge/GitHub-Ailin09-181717?style=flat-square&logo=github&logoColor=white" /></a>
  <a href="mailto:rutchleailin@gmail.com"><img alt="Email" src="https://img.shields.io/badge/email-rutchleailin@gmail.com-5C5346?style=flat-square" /></a>
</p>

Construyo aplicaciones web y llevo la parte frontend de productos que tienen que durar: arquitectura, componentes, estado e integración con el backend. Trabajo sobre todo con Angular, también con React, y me importa tanto el código como lo que el producto le pide a la interfaz.

Argentina · remoto LATAM · más de cinco años construyendo software en equipos de producto.

<p align="center">
  <a href="https://ailin-rutchle.vercel.app">
    <img src="https://ailin-rutchle.vercel.app/og.png" alt="Portada del portafolio Digital Disruption" width="760" />
  </a>
</p>

## Qué hago

| | | |
| --- | --- | --- |
| **01 · Construir** | **02 · Resolver** | **03 · Pensar en el producto** |
| Aplicaciones web enterprise con Angular, React y TypeScript. | Funcionalidades complejas, APIs REST, gestión de estado y modernización de aplicaciones. | Desarrollo hands-on, code reviews e incidencias en producción, con foco en productos mantenibles. |

Me presento como Frontend Developer: Angular, React y TypeScript, con especialización en Angular 12, 16 y 18, Signals, NgRx y RxJS. En Innevo Chile trabajé en seguros y plataformas transaccionales. Antes estuve en REVAI (salud, React, microfrontends) y en Follow Hub (logística).

Algunos productos de ese recorrido: Reale Mini Flotas, Reale Cotizador, Reale Denuncio, SurTicket, el sitio de Innevo, REVAI, Follow Hub y Shall Not Pass.

## Este proyecto

Este repositorio es el portafolio [Digital Disruption](https://ailin-rutchle.vercel.app). Es una sola página editorial, con casos de estudio por proyecto, pensada para leerse como una pieza y no como un currículum en grilla.

La home recorre ocho momentos:

1. **Entrada**, con el nombre y el estado actual
2. **Perfil**, el enfoque de trabajo
3. **Proyectos**, cada uno con su composición visual
4. **Trayectoria**, roles y períodos
5. **Tecnologías**
6. **Recomendaciones**
7. **Formación**
8. **Contacto**

Cada proyecto abre en `/work/:slug`. El texto, los roles y el stack viven en un solo lugar, `src/app/core/content.ts`, para que el sitio no dependa de copiar contenido entre componentes.

El motion corre con GSAP y se apaga si la persona prefiere menos animación o está en una pantalla chica. La navegación, el progreso de scroll y el shell están en `src/app/layout/`. El build se publica en Vercel.

```
src/app/core/content.ts        texto, proyectos, trayectoria y contacto
src/app/sections/              bloques de la home
src/app/pages/case-study/      ficha de cada proyecto
src/app/layout/                navegación, shell y progreso
src/styles.scss                estilos globales
```

## Stack del sitio

Angular 21 · TypeScript · Sass · GSAP · Vitest · Node 22

En el trabajo de producto, el stack de todos los días es más amplio: Angular Signals, RxJS, NgRx, Redux, Angular Material, PrimeNG, Qwik, Tailwind, microfrontends, APIs REST, y del lado de datos Node.js, Firebase, MongoDB, Oracle y MySQL.

## Correrlo en local

Hace falta Node `>= 22.12`.

```bash
npm install
npm start
```

La app queda en `http://localhost:4200/` y se recarga al guardar. `npm run build` deja la versión de producción en `dist/`. `npm test` corre los tests con Vitest.

## Contacto

[ailin-rutchle.vercel.app](https://ailin-rutchle.vercel.app) · [LinkedIn](https://www.linkedin.com/in/ailin-rutchle/) · [rutchleailin@gmail.com](mailto:rutchleailin@gmail.com)
