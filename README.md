# SOLID Principles Visualizer

An interactive single-page app that teaches the five SOLID object-oriented design principles through toggleable, animated UML-style diagrams. Each principle can be switched between a **violation** (anti-pattern) and a **compliant** (correct) design to make the contrast immediately visible.

**Live site:** https://dizzie42.github.io/solid-visualizer/

---

## What's covered

| Letter | Principle | Core idea |
|--------|-----------|-----------|
| **S** | Single Responsibility | One class → one reason to change |
| **O** | Open / Closed | Extend behavior without modifying existing code |
| **L** | Liskov Substitution | Subclasses must honor the parent contract |
| **I** | Interface Segregation | Prefer small, focused interfaces |
| **D** | Dependency Inversion | Depend on abstractions, not concretions |

Each card shows:
- A plain-English description of the principle
- A toggle between the **violation** (how it's commonly done wrong) and the **compliant** design
- An SVG diagram illustrating class/interface relationships
- A one-line summary of what changed and why it matters

Principles can be shown or hidden using the toggle bar at the top — useful for focusing on one concept at a time.

---

## Tech stack

- **React 19** + **TypeScript** — components and hooks
- **Vite 8** — dev server and production build
- **Tailwind CSS v4** — styling via the `@tailwindcss/vite` plugin
- **Vitest** + **React Testing Library** — unit tests
- **GitHub Actions** — CI/CD deploying to GitHub Pages on every push to `main`

The project's own code is structured to follow SOLID:
- Each diagram component has a single responsibility (SRP)
- New principles plug in via `diagramRegistry.ts` without touching existing components (OCP)
- All diagram components satisfy the same `DiagramProps` interface (LSP / ISP)
- `PrincipleCard` depends on `ComponentType<DiagramProps>`, not any concrete diagram (DIP)

---

## Getting started

```bash
npm install
npm run dev        # start dev server at http://localhost:5173/solid-visualizer/
npm run test:run   # run all tests once
npm run coverage   # run tests with per-file coverage report
npm run build      # production build → dist/
```

---

## Project structure

```
src/
├── types/              # shared TypeScript interfaces (Principle, DiagramProps, …)
├── data/               # principles metadata array — add a new principle here
├── hooks/
│   └── usePrinciples.ts  # selection state for which principles are visible
├── components/
│   ├── Header.tsx
│   ├── PrincipleSelector.tsx   # toggle bar
│   ├── PrincipleCard.tsx       # card wrapper with violation/compliant toggle
│   └── diagrams/
│       ├── diagramRegistry.ts  # maps principle id → diagram component
│       ├── SRPDiagram.tsx
│       ├── OCPDiagram.tsx
│       ├── LSPDiagram.tsx
│       ├── ISPDiagram.tsx
│       └── DIPDiagram.tsx
└── tests/              # Vitest + RTL unit tests
```
 
## Adding a new principle

1. Add an entry to `src/data/principles.ts`
2. Create `src/components/diagrams/XYZDiagram.tsx` implementing `DiagramProps`
3. Register it in `src/components/diagrams/diagramRegistry.ts`

No other files need to change.

---

## Deployment

Pushes to `main` automatically trigger the GitHub Actions workflow (`.github/workflows/deploy.yml`), which runs tests and deploys the built site to GitHub Pages.

To enable Pages on a fresh fork: **Settings → Pages → Source → GitHub Actions**.
