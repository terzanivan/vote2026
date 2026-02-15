# Agentic Coding Guidelines - Vote 2026

This document provides essential information for autonomous agents (AI models, CLI agents, etc.) working on the **Vote 2026** project. Adhere to these guidelines to ensure consistency, quality, and maintainability.

## 🛠 Build, Lint, and Test Commands

The project uses `bun` as the primary package manager (as seen in `bun.lock`).

- **Development:** `bun run dev` - Starts the Vite development server with HMR.
- **Production Build:** `bun run build` - Runs type-checks followed by the production build.
- **Build Only:** `bun run build-only` - Skips type-checking for faster build verification.
- **Type-check:** `bun run type-check` - Executes `vue-tsc` to verify TypeScript types across `.vue` and `.ts` files.
- **Linting:** `bun run lint` - Runs ESLint with auto-fix enabled. Targets `.vue, .js, .jsx, .cjs, .mjs, .ts, .tsx`.
- **Formatting:** `bun run format` - Runs Prettier to enforce consistent styling in the `src/` directory.
- **Testing (All):** `bun run test:unit` - Runs all unit tests using Vitest.
- **Testing (Single File):** `npx vitest src/__tests__/BaseButton.spec.ts` - Recommended for targeted verification.
- **Testing (Watch Mode):** `npx vitest` - Useful during active development of logic or components.

## 🎨 Code Style & Project Conventions

### General Technology Stack

- **Framework:** Vue 3 (Composition API)
- **Language:** TypeScript (Strict mode)
- **Styling:** Tailwind CSS (Utility-first)
- **Icons:** Lucide Vue Next (`lucide-vue-next`)
- **Routing:** Vue Router 4
- **Charts:** Chart.js with `vue-chartjs`
- **Testing:** Vitest + `@vue/test-utils` + `jsdom`

### Naming Conventions

- **Components:** PascalCase (e.g., `TurnoutChart.vue`, `BaseAccordion.vue`).
- **Files/Directories:** camelCase or kebab-case for non-component files (e.g., `turnoutData.ts`).
- **Variables/Functions:** camelCase (e.g., `const roadmapItems = [...]`).
- **Interfaces/Types:** PascalCase, often suffixed with `Data` or `Props` if specific (e.g., `ElectionData`).
- **CSS Classes:** Tailwind utility classes are preferred. If custom classes are needed, use kebab-case and define them in `src/assets/styles/main.css` using `@apply`.

### Vue & TypeScript Best Practices

- **Script Setup:** Always use `<script setup lang="ts">`.
- **Props:** Use `defineProps<Props>()` with a locally defined interface. Use `withDefaults` for default values to ensure type safety in templates.
- **Emits:** Use `defineEmits<{ (e: 'update', value: string): void }>()`.
- **Reactivity:**
  - Use `ref()` for primitive values and most objects.
  - Use `computed()` for any derived state to ensure optimal performance.
- **Templates:** Use shorthand syntax for directives (`@click`, `:props`, `#slot`).
- **Typing:** Strict typing is required. Avoid `any` at all costs. If a type is unknown, use `unknown` and perform type narrowing.

### Imports & Aliases

- Always use the `@` alias for the `src/` directory to avoid deeply nested relative paths.
- **Import Order:**
  1. Vue core imports (`ref`, `computed`, `onMounted`)
  2. Third-party libraries (`lucide-vue-next`, `vue-router`)
  3. Project components (`@/components/...`)
  4. Data and constants (`@/data/...`)
  5. Types/Interfaces
  6. Styles/Assets

### Styling & UI (Tailwind CSS)

- **Standardized Padding/Spacing:** Use the `container-custom` class for main content areas.
- **Color Palette:**
  - `vote-navy`: `#0f2f64` (Primary text and dark backgrounds)
  - `vote-green`: `#63e53a` (Accents, success, "Vote" branding)
  - `vote-red`: `#de3f35` (Warning, urgency)
  - `smoke-grey`: `#eff4f0` (Secondary backgrounds)
- **Animations:** Use `reveal-on-scroll` for entry animations on sections.
- **Responsive Design:** Mobile-first approach. Use `sm:`, `md:`, `lg:`, `xl:` prefixes for responsive adjustments.

### Internationalization & Content

- The primary language of the application is **Bulgarian (BG)**.
- Ensure all user-facing strings are in Bulgarian.
- Dates and numbers should follow Bulgarian formatting conventions (e.g., `26 март 2017`).

### Error Handling

- Use `try/catch` for all asynchronous logic (e.g., dynamic imports, future API calls).
- As there is currently no global error boundary, ensure local components handle state gracefully (e.g., loading and error states for data-heavy components like `TurnoutChart`).

### Testing Strategy

- **Location:** All tests reside in `src/__tests__/`.
- **Naming:** Match the component name with a `.spec.ts` suffix.
- **Content:**
  - Test for correct rendering of props.
  - Test for emitted events on user interaction.
  - Test for conditional rendering (v-if/v-else).
- **Execution:** Verify changes by running `npm run test:unit` before committing.

## 📂 Directory Structure

```text
src/
├── assets/           # Global styles (main.css) and static assets
├── components/       # Component-based architecture
│   ├── base/         # Generic, reusable UI atoms (BaseButton, BaseCard)
│   ├── brand/        # Branding elements (AppLogo)
│   ├── features/     # Logic-heavy or domain-specific features (AppCountdown, TurnoutChart)
│   └── layout/       # Structural components (Navbar, Footer)
├── data/             # Static data files and constants (turnoutData.ts)
├── router/           # Navigation and route definitions
├── views/            # Top-level page components (HomeView, WhyVoteView)
├── types/            # Shared TypeScript interfaces (if applicable)
├── __tests__/        # Component and unit tests
├── App.vue           # Root component
└── main.ts           # Application entry point
```

---

_Note: This file is a living document intended for AI and human agents. Update this file when introducing new architectural patterns or significant tooling changes._
