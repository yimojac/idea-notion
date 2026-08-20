# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## 📋 Project Context

- **PRD 문서**: @docs/PRD.md — 프로젝트 요구사항, 기능 정의, 기술 스택
- **개발 로드맵**: @docs/ROADMAP.md — Phase별 구현 계획, Task별 체크리스트, 진행 상황

## ⚠️ Critical: This is NOT the Next.js You Know

**Next.js 16** has breaking changes — APIs, conventions, and file structure may differ from your training data. Before writing any code:

1. **Read the Next.js 16 guide**: `node_modules/next/dist/docs/` contains updated documentation
2. **Heed deprecation notices**: Features may have been renamed or removed
3. **Check App Router patterns**: This project uses the modern App Router exclusively (no Pages Router)

## 🚀 Quick Commands

### Development
```bash
npm run dev          # Start dev server at http://localhost:3000
npm run build        # Build for production
npm run start        # Run production server
npm run lint         # Run ESLint (no fix by default)
```

## 📁 Project Architecture

### Folder Structure
```
src/
├── app/                      # Next.js App Router
│   ├── layout.tsx           # Root layout with providers
│   ├── page.tsx             # Home page
│   ├── globals.css          # Global Tailwind + CSS variables
│   ├── error.tsx            # Error boundary
│   ├── not-found.tsx        # 404 handler
│   ├── robots.ts            # SEO robots.txt generator
│   ├── sitemap.ts           # SEO sitemap generator
│   ├── manifest.ts          # PWA manifest
│   └── examples/            # Example pages (6 category showcases)
│
├── components/
│   ├── ui/                  # shadcn/ui primitive components (auto-generated)
│   ├── layout/              # Header, Footer, Container, MobileNav
│   ├── common/              # ThemeToggle, Logo (cross-project reusable)
│   ├── providers/           # ThemeProvider (next-themes)
│   └── sections/            # Homepage & example page sections (Hero, etc.)
│
├── lib/
│   ├── utils.ts             # cn() helper for class merging
│   ├── mock/                # Mock data (e.g., sample users)
│   └── validations/         # Zod schema definitions
│
├── hooks/                   # Custom React hooks
├── public/                  # Static assets
└── app/api/                 # Route handlers (Next.js API)
```

### Key Design Principles
- **Library-first**: Never reinvent; use validated libraries (react-hook-form, zod, next-themes, sonner)
- **Component isolation**: Each UI component is self-contained and composable
- **Type safety**: TypeScript enabled, but `strict: false` (see below)
- **Dark mode**: Automatic with next-themes; toggle available via `ThemeToggle` component

## 🛠️ Core Technology Stack

### Runtime & Framework
- **Next.js 16.2.12**: App Router, Server/Client Components, Route handlers
- **React 19.2.4**: Server Components, Client Components, use() hook
- **TypeScript ^5**: Module resolution set to `bundler`, path alias `@/*`

### Styling & UI
- **Tailwind CSS v4**: CSS-driven utilities (no PostCSS plugin config needed in v4)
- **shadcn/ui** (base-nova): Copy-paste component library using `@base-ui/react`
- **@base-ui/react**: Headless, accessible component primitives
- **lucide-react**: Icon library (tree-shakeable)

### Form & Validation
- **react-hook-form ^7.85**: Lightweight form state management
- **@hookform/resolvers ^5.7**: Zod resolver integration
- **zod ^4.4**: Schema-first validation (define schema, get types for free)

### Utilities & Experience
- **next-themes ^0.4**: Dark/Light/System mode with localStorage sync
- **sonner ^2.0**: Toast notification UI
- **class-variance-authority ^0.7**: Variant CSS utility (used by shadcn)
- **clsx / tailwind-merge**: Class merging helpers

## 📋 Common Development Tasks

### Adding a New shadcn Component
```bash
npx shadcn@latest add button
npx shadcn@latest add table
# Components are copied to src/components/ui/
# Customize via the copied file, not node_modules
```

### Implementing a Form
1. Define validation schema in `src/lib/validations/myform.ts`:
```typescript
import { z } from 'zod'

export const myFormSchema = z.object({
  email: z.string().email('Invalid email'),
  message: z.string().min(10),
})
```

2. Use in a Client Component:
```typescript
'use client'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { myFormSchema } from '@/lib/validations/myform'

export function MyForm() {
  const form = useForm({
    resolver: zodResolver(myFormSchema),
  })
  
  return (
    <form onSubmit={form.handleSubmit(onSubmit)}>
      {/* Form fields using shadcn Form component */}
    </form>
  )
}
```

### Toggling Dark Mode
```typescript
'use client'
import { useTheme } from 'next-themes'

export function MyComponent() {
  const { theme, setTheme } = useTheme()
  
  return (
    <button onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}>
      Toggle
    </button>
  )
}
```

### Displaying Toasts
```typescript
import { toast } from 'sonner'

toast.success('완료되었습니다!')
toast.error('오류가 발생했습니다')
toast.loading('처리 중...')
```

### Creating a Route Handler
```typescript
// app/api/users/route.ts
import { NextRequest, NextResponse } from 'next/server'

export async function GET(request: NextRequest) {
  return NextResponse.json({ data: [] })
}

export async function POST(request: NextRequest) {
  const body = await request.json()
  return NextResponse.json({ created: body }, { status: 201 })
}
```

## ⚙️ Configuration Notes

### TypeScript (`tsconfig.json`)
- **strict: false** — Type checking is enabled but not fully strict. Code may have implicit `any` in some contexts. Consider gradually enabling strict mode when feasible.
- **Path alias** `@/*` maps to `src/*` for cleaner imports
- **jsx: react-jsx** — JSX requires no React import in scope

### ESLint (`eslint.config.mjs`)
- Uses `eslint-config-next` (core-web-vitals + typescript rules)
- Flat config format (ESLint v9+)
- Ignores: `.next/`, `out/`, `build/`, `next-env.d.ts`

### Environment Variables
- `.env.local` for local development (not committed)
- `NEXT_PUBLIC_*` prefix for client-side vars
- Example: `NEXT_PUBLIC_APP_URL=http://localhost:3000`

## 🎯 Example Pages Structure

The project includes 6 example categories under `/examples`:
1. **Components** — Button, Card, Badge, Form controls, Overlays
2. **Forms** — Contact form with react-hook-form + zod
3. **Layouts** — Sidebar layout, Grid patterns, Flex patterns
4. **Hooks** — State hooks, Browser hooks, Debounced search
5. **Data Fetching** — Server-side fetch, Client-side fetch, Error/Loading states
6. **Settings** — PWA demo, Performance (Web Vitals), SEO settings

### Adding a New Example Page
1. Create a new route: `src/app/examples/myfeature/page.tsx`
2. Create a section component: `src/components/sections/examples/myfeature-showcase/`
3. Add to the examples index if needed

## 📊 Type Safety & Validation Strategy

- **Schemas first**: Always define Zod schemas for forms and API inputs
- **Type inference**: Use `z.infer<typeof schema>` to derive types from schemas
- **Route handlers**: Validate request bodies before processing

Example:
```typescript
export const contactFormSchema = z.object({
  name: z.string().min(1, 'Name is required'),
  email: z.string().email(),
})

export type ContactFormData = z.infer<typeof contactFormSchema>
```

## 🚀 Deployment

### Vercel (Recommended)
```bash
vercel
# Automatically detects Next.js and configures
```

### Docker
```bash
docker build -t starterkit .
docker run -p 3000:3000 starterkit
```

### Environment Variables on Deploy
Add to your deployment platform:
- `NEXT_PUBLIC_APP_URL=https://yourdomain.com`
- Any API keys or secrets needed by route handlers

## 🔍 Debugging Tips

1. **Next.js breaking changes**: Check `node_modules/next/dist/docs/` first
2. **Type errors**: Run `npm run lint` to catch ESLint + TypeScript issues
3. **Dark mode not applying**: Ensure `ThemeProvider` wraps your app in `layout.tsx`
4. **Forms not validating**: Verify Zod schema in `lib/validations/` and resolver in `useForm()`
5. **Stale imports**: Run `npm run dev` again after adding new shadcn components

## 📚 Important Resources

- **Next.js Docs** (v16): `node_modules/next/dist/docs/`
- **shadcn/ui**: https://ui.shadcn.com
- **Tailwind CSS v4**: https://tailwindcss.com
- **react-hook-form**: https://react-hook-form.com
- **Zod**: https://zod.dev

## 🧪 Testing & Code Quality

- **ESLint**: `npm run lint` (check only; add `--fix` to auto-fix)
- **TypeScript**: Integrated via `next dev` and `npm run build`
- **No built-in test runner**: Add Jest, Vitest, or Playwright as needed

## 🎨 Styling Conventions

- **Tailwind-first**: Use Tailwind classes over custom CSS
- **CSS variables**: Global colors defined in `globals.css` (oklch format)
- **Component variants**: Use `class-variance-authority` via shadcn components
- **Dark mode**: CSS variables automatically swap via `.dark` class

## 💡 Performance Considerations

- **Server Components by default**: Wrap in `'use client'` only when needed (forms, hooks, events)
- **Image optimization**: Use `next/image` for automatic optimization
- **Code splitting**: Next.js automatically code-splits at route boundaries
- **Web Vitals**: Monitored via `src/components/sections/examples/settings-showcase/performance-demo.tsx`

## 🔗 MCP Servers & Tools

This project has Playwright MCP support configured for browser automation in Claude Code interactions. This enables:
- Page navigation and DOM inspection
- Form filling and interaction testing
- Screenshot capture for visual debugging
- JavaScript evaluation in the browser context

Use Playwright MCP for testing UI changes in a real browser during development.
