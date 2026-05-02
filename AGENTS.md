<!-- BEGIN:nextjs-agent-rules -->
# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` before writing any code. Heed deprecation notices.
<!-- END:nextjs-agent-rules -->

---

# Project: Twitter/X Clone

Faithful clone of Twitter/X. Dark mode default. Mobile-first.

## Stack

| Layer | Tech |
|---|---|
| Framework | Next.js 16.2.4 (App Router) |
| Runtime | React 19.2.4 |
| Language | TypeScript (strict mode) |
| Styling | Tailwind CSS v4 — pure, no component libraries |
| Backend | Supabase (database + realtime + storage) |
| Auth | Supabase Auth |
| State | Zustand |
| Forms | react-hook-form + yup |
| HTTP | axios |
| Animation | framer-motion |
| Formatter | Prettier |
| Deploy | Vercel |

## TypeScript

`tsconfig.json` must have `"strict": true`. No `any`. Explicit return types on all functions/components.

## Naming Conventions

- Files/folders: `camelCase` (e.g., `tweetCard.tsx`, `useAuth.ts`)
- React components: `PascalCase` export (e.g., `export default function TweetCard`)
- Zustand stores: `use[Name]Store.ts` (e.g., `useFeedStore.ts`)
- Types/interfaces: `PascalCase` with no `I` prefix (e.g., `Tweet`, `UserProfile`)
- Supabase hooks/queries: `use[Resource]Query.ts`

## Architecture: Feature-based Micro-frontend

```
src/
  features/
    auth/
      components/
      hooks/
      store/
      types/
      api/
    feed/
    tweet/
    profile/
    dms/
    notifications/
    search/
    explore/
  shared/
    components/      # reusable UI atoms (Button, Avatar, Icon, Modal...)
    hooks/           # shared hooks (useMediaQuery, useDebounce...)
    store/           # global store slices if shared across features
    types/           # global types (User, supabase generated types...)
    lib/
      supabase.ts    # supabase client singleton
      axios.ts       # axios instance
    utils/
app/
  (auth)/
    login/
    register/
  (main)/
    page.tsx         # feed (home)
    [username]/      # profile
    messages/
    notifications/
    search/
    explore/
  layout.tsx
  globals.css
```

Each feature is self-contained: its own components, hooks, store slice, types, and API calls. Cross-feature communication goes through `shared/`.

## Component Rules

- Server Components by default. Add `"use client"` only when needed (interactivity, hooks, browser APIs).
- No component library. Build everything with Tailwind v4 classes.
- Dark mode via `dark:` variants. Root HTML has `class="dark"` always (default dark).
- Mobile-first breakpoints: `sm:`, `md:`, `lg:`.

## Supabase

- Client singleton at `src/shared/lib/supabase.ts` — use `createBrowserClient` / `createServerClient` from `@supabase/ssr`.
- Never expose `service_role` key on client side.
- Use Supabase generated types from `src/shared/types/supabase.ts`.
- Auth state via Zustand store hydrated from Supabase session.

## Zustand

- One store slice per feature at `src/features/[feature]/store/use[Feature]Store.ts`.
- Use `immer` middleware for complex state.
- Persist auth store with `persist` middleware.

## Forms

- All forms: `react-hook-form` + `yup` schema validation.
- Schemas defined in `src/features/[feature]/types/[formName]Schema.ts`.

## HTTP / API

- Use axios instance from `src/shared/lib/axios.ts` for external calls.
- Supabase calls go through Supabase client directly, not axios.

## AI Rules (NEVER do these)

- No auto-commits.
- No refactoring outside the scope of the requested feature.
- No adding features, helpers, or abstractions not explicitly asked for.
- No changing files not directly related to the task.
- No `any` type.
- No inline styles — Tailwind classes only.
- No light mode defaults — always dark first.
- Read `node_modules/next/dist/docs/` before using any Next.js API.
