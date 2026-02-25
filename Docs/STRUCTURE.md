# Project structure (production-ready)

```
Portfolio website/
├── public/                 # Static assets (favicon, resume, etc.)
├── src/
│   ├── app/                # Next.js App Router
│   │   ├── layout.tsx      # Root layout, metadata, JSON-LD
│   │   ├── page.tsx        # Home page
│   │   ├── not-found.tsx   # 404 page
│   │   ├── globals.css     # Global styles
│   │   └── blog/           # Blog routes
│   │       ├── page.tsx    # Blog list
│   │       └── [slug]/page.tsx
│   ├── components/
│   │   ├── common/         # Shared app components
│   │   │   ├── index.ts    # Barrel export
│   │   │   ├── ContactWidget.tsx
│   │   │   ├── CursorAero.tsx
│   │   │   ├── PencilButton.tsx
│   │   │   ├── ThemeToggle.tsx
│   │   │   └── theme-provider.tsx
│   │   └── ui/             # shadcn/ui primitives
│   ├── hooks/              # React hooks
│   │   ├── use-in-view.ts
│   │   ├── use-mobile.ts
│   │   └── use-toast.ts
│   ├── lib/                # Utilities and shared logic
│   │   ├── utils.ts        # cn(), etc.
│   │   ├── highlight-keywords.tsx
│   │   ├── constants/      # Site config
│   │   │   ├── index.ts
│   │   │   └── site.ts
│   │   └── blog/           # Blog data and types
│   │       ├── index.ts
│   │       ├── types.ts
│   │       └── posts.ts
│   └── types/              # Shared TypeScript types
│       └── index.ts
├── next.config.mjs
├── tsconfig.json            # paths: @/* -> ./src/*
├── tailwind.config.ts
├── package.json
└── vercel.json
```

## Path alias

- `@/*` → `./src/*` (e.g. `@/components/common`, `@/lib/constants`, `@/lib/blog`)

## Conventions

- **components/common**: App-specific shared components (export via `components/common/index.ts`).
- **components/ui**: Design system / shadcn components; import from `@/components/ui/<name>`.
- **lib/constants**: Single source of truth for URLs, contact info, feature flags.
- **lib/blog**: Blog content and API (getPostBySlug, getAllSlugs); types in `lib/blog/types.ts`.
- **hooks**: Reusable React hooks; colocate with usage when hook is feature-specific.
