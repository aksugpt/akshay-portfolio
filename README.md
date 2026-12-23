# Akshay Gupta · Portfolio

A responsive React and TypeScript portfolio featuring MedRoute, agent memory research, software projects, education and work experience. The industrial layout uses locally hosted photographs and fonts. Vite builds the static site.

## Local development

Use Node.js 22.12+ or 24 and npm. Run these commands in the repository root.

```sh
npm ci
npm run dev
```

## Check and preview

```sh
npm run lint
npm run build
npm run preview
```

Serve the generated `dist` directory at the domain root. The contact form opens a draft in the visitor's email app. It does not send or store messages on a server.

## Editing

- Update projects, skills, research, career dates and contact links in `src/data/portfolio.ts`.
- Edit the section components in `src/components` and layout rules in `src/styles/index.css`.
- Keep the public résumé at `public/resume.pdf`. The hero and footer offer downloads.
- The portrait is an AI-assisted edit of Akshay’s photo. The hero uses a transparent processor render with CSS perspective and pointer tracking. Project thumbnails use transparent WebP renders in `public/images`. The detail dialogs use animated SVGs in `src/components/ProjectFlow.tsx`. The memory diagram and common shapes live in `src/components/FlowDiagram.tsx`.

- Project artwork loops are in `src/components/ThumbnailMotion.tsx` and `src/styles/thumbnail-motion.css`. The Projects and Research controls share one pause state across the site. Reduced motion keeps the icons still.
- Timeline entries and their labels live in `src/data/portfolio.ts`. Match new skill labels to icons in `src/components/Experience.tsx`. The timeline uses original AI-generated illustrations and looping CSS animations in `src/styles/experience.css` that respect reduced motion.
- The contact section uses the addresses and profile URLs in `links`. Its paper plane is an AI-generated WebP. The logo and flight animations loop while in view. The two copy buttons use the browser clipboard where available.
- The five illustrated topic buttons are in `src/components/Research.tsx`. They select the existing research text and animated diagrams. Original AI-generated WebP icons live in `public/images`. Content stays on the selected topic while decorative artwork loops. The memory diagram cycles through its three decisions in Research.
