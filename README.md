# Néstor Montenegro — Portafolio

[![Cloudflare Pages](https://img.shields.io/badge/Cloudflare_Pages-✓-F38020?logo=cloudflare)](https://nestor-portafolio.pages.dev)
[![React](https://img.shields.io/badge/React-19-61DAFB?logo=react)](https://react.dev)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.8-3178C6?logo=typescript)](https://www.typescriptlang.org)
[![Vite](https://img.shields.io/badge/Vite-8-646CFF?logo=vite)](https://vite.dev)

Portafolio de una sola página para **Néstor Montenegro**, Desarrollador Full Stack de Guatemala. Diseño neobrutalista editorial sobre papel crema y tinta, con paletas secuenciales inspiradas en las franquicias de LeBron James.

## Stack

| Categoría | Tecnologías |
|---|---|
| Core | React 19, TypeScript 5.8, Vite 8 |
| Estilos | Tailwind CSS 4 |
| Animación | Framer Motion (`LazyMotion` + `m`), Three.js con shaders GLSL |
| Iconos | Lucide React, React Icons |
| Tipografía | Anton y Space Grotesk (Google Fonts) |
| PWA | `vite-plugin-pwa` + Workbox |
| Calidad | ESLint 9 + typescript-eslint |

## Requisitos

- Node.js >= 22.12
- pnpm 12.21

```bash
pnpm install
pnpm dev      # http://localhost:3000
pnpm lint
pnpm build
pnpm preview
```

## Estructura

```
src/
├── App.tsx                 # Composición y estado de sección activa
├── index.css               # Tokens, tipografía y componentes neobrutalistas
├── components/
│   ├── brand/              # León, rosario, medalla y símbolos propios (SVG)
│   ├── effects/            # Escenas Three.js: partículas, balón y trayectoria
│   ├── layout/             # Cabecera, cajón móvil y volver arriba
│   ├── sections/           # Inicio, Sobre mí, Proyectos, Experiencia, Contacto, Pie
│   └── ui/                 # Botones, chips, tarjetas y entradas de concierto
├── data/projects.ts        # Los seis proyectos
├── lib/                    # Configuración, animaciones, navegación e iconos
└── types/project.ts
```

## Contacto

- **Email**: [realdanii135@gmail.com](mailto:realdanii135@gmail.com)
- **LinkedIn**: [linkedin.com/in/nestor-montenegro](https://www.linkedin.com/in/nestor-montenegro)
- **GitHub**: [github.com/nestord23](https://github.com/nestord23)

---

*Desarrollado por Néstor Montenegro · Guatemala*
