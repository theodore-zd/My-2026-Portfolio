# PROJECT KNOWLEDGE BASE

**Generated:** 2026-03-18
**Stack:** Astro 5 + React 19 + TypeScript + Tailwind CSS 4 + shadcn/ui

## OVERVIEW

Personal portfolio site with terminal/developer aesthetic. Uses Astro for static generation, React for interactive components, and shadcn/ui primitives. Content lives in `src/data/resume.ts` as a single source of truth.

## STRUCTURE

```
/
├── src/
│   ├── pages/           # Astro routes (index.astro, blog/)
│   ├── layouts/         # main.astro - shared layout wrapper
│   ├── components/      # Astro sections + React components
│   │   └── ui/          # shadcn/ui primitives (41 components)
│   ├── data/            # resume.ts - all portfolio content
│   ├── lib/             # utils.ts - cn() helper
│   └── styles/          # global.css - Tailwind + custom utilities
├── public/              # Static assets (logos, favicon, resume PDF)
├── OLD-REFEREBNCE-components/  # Legacy reference - ignore
└── astro.config.mjs     # Astro + React + Tailwind integration
```

## WHERE TO LOOK

| Task                | Location                         | Notes                                                           |
| ------------------- | -------------------------------- | --------------------------------------------------------------- |
| Add/modify content  | `src/data/resume.ts`             | Single source: name, skills, experience, projects               |
| Add page/section    | `src/pages/` + `src/components/` | Create `.astro` component, import in page                       |
| Style modifications | `src/styles/global.css`          | Custom utilities: `.terminal-card`, `.cursor-blink`, animations |
| UI primitives       | `src/components/ui/`             | shadcn/ui - use `npx shadcn@latest add <component>`             |
| Interactive React   | `src/components/*.tsx`           | Use `client:load` directive in Astro                            |
| Theme colors        | `src/styles/global.css`          | `:root` and `.dark` CSS variables                               |

## CONVENTIONS

- **Path alias:** `@/*` maps to `./src/*` (tsconfig.json)
- **Component naming:** PascalCase for files (`Hero.astro`, `AboutCard.tsx`)
- **React in Astro:** Add `client:load` directive for hydration
- **Styling:** Tailwind classes + custom utilities from global.css
- **Content data:** All portfolio content in `src/data/resume.ts`

## ANTI-PATTERNS (THIS PROJECT)

- Don't edit `src/components/ui/*` directly - regenerate via shadcn CLI
- Don't create separate data files - extend `resume.ts`
- Don't inline styles - use Tailwind or add to `global.css`

## UNIQUE STYLES

Terminal/developer aesthetic with:

- `.terminal-card` - border + glow hover effect
- `.terminal-prompt` - prepends `$ ` in primary color
- `.terminal-path` - prepends `~/` path indicator
- `.cursor-blink` - animated block cursor `▋`
- `.code-brackets` - wraps text in `[ ]`
- `.glow-primary` - primary color box-shadow glow
- `.text-gradient` - gradient text effect
- `.grid-bg`, `.dot-pattern` - background patterns

Animations: `animate-fade-up`, `animate-fade-in`, `animate-slide-in-left`, `animate-pulse-glow` with `delay-{100-500}` variants.

## COMMANDS

```bash
npm run dev       # Start dev server (localhost:4321)
npm run build     # Build for production
npm run preview   # Preview production build
npm run lint      # ESLint check
npm run format    # Prettier format
npm run typecheck # Astro type check
```

## NOTES

- Default theme is dark (fallback in main.astro script)
- Theme toggle uses `#theme-toggle` button + localStorage
- Mobile menu toggle uses `#mobile-menu-toggle` button