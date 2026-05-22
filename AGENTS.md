# AGENTS.md — Folio (Portfolio Builder)

This file is the standing instruction set for every agent spawned in this workspace.
Read it fully before planning or writing any code.

---

## PROJECT OVERVIEW

You are building **Folio** — a portfolio builder for non-developers.
Users log in, answer questions, and get a live portfolio at a unique URL path (e.g. folio.app/rahul-sharma).

The goal for this session is to **scaffold the full project from zero to a working MVP**.

---

## TECH STACK — NON-NEGOTIABLE

| Layer | Choice |
|---|---|
| Database | Convex DB (native queries) |
| Auth | BetterAuth (with Convex adapter) |
| AI | OpenRouter API (model: `google/gemma-4-26b-a4b-it:free` as default) |
| Language | TypeScript everywhere — no plain JS files, ever |

---

## ARCHITECTURE

```
/
├── app/                        # Next.js App Router
│   ├── (auth)/                 # login, signup pages
│   ├── (dashboard)/            # authenticated user dashboard
│   │   ├── onboarding/         # new user flow
│   │   ├── editor/             # section-by-section portfolio editor
│   │   └── analytics/          # page view stats
│   ├── [slug]/              # public portfolio pages (path-based routing)
│   └── api/                    # API routes (BetterAuth, webhooks)
├── convex/                     # ALL database logic lives here
│   ├── schema.ts               # single source of truth for all tables
│   ├── users.ts
│   ├── portfolios.ts
│   ├── profiles.ts
│   ├── sections/
│   │   ├── experience.ts
│   │   ├── education.ts
│   │   ├── projects.ts
│   │   ├── skills.ts
│   │   ├── achievements.ts
│   │   ├── testimonials.ts
│   │   ├── blogPosts.ts
│   │   └── gallery.ts
│   └── analytics.ts
├── components/
│   ├── ui/                     # shadcn components (auto-generated, do not edit)
│   ├── editor/                 # dashboard editor components
│   ├── portfolio/              # public portfolio rendering components
│   └── shared/                 # shared across both
├── lib/
│   ├── auth.ts                 # BetterAuth config
│   ├── openrouter.ts           # OpenRouter client + helpers
│   └── utils.ts
└── proxy.ts                    # auth protection middleware
```

---

## CONVEX SCHEMA

Define this exactly in `convex/schema.ts`. Use Convex's native `defineSchema` and `defineTable`.

```ts
import { defineSchema, defineTable } from "convex/server";
import { v } from "convex/values";

export default defineSchema({

  portfolios: defineTable({
    userId: v.string(),                  // BetterAuth user id
    slug: v.string(),                     // e.g. "rahul-sharma" — unique, used in /[slug] route
    customDomain: v.optional(v.string()),
    templateSlug: v.string(),            // e.g. "visual-first"
    theme: v.object({
      accentColor: v.optional(v.string()),
      fontPair: v.optional(v.string()),
      darkMode: v.optional(v.boolean()),
    }),
    isPublished: v.boolean(),
    publishedAt: v.optional(v.number()),
    seoTitle: v.optional(v.string()),
    seoDescription: v.optional(v.string()),
    seoKeywords: v.optional(v.array(v.string())),
    ogImageUrl: v.optional(v.string()),
    pageViews: v.number(),
    completionPct: v.number(),
  })
  .index("by_userId", ["userId"])
  .index("by_slug", ["slug"]),

  profiles: defineTable({
    portfolioId: v.id("portfolios"),
    displayName: v.string(),
    profession: v.string(),
    professionGroup: v.optional(v.string()),
    headline: v.optional(v.string()),
    bio: v.optional(v.string()),
    bioVariant: v.optional(v.string()),  // "professional" | "casual" | "punchy"
    location: v.optional(v.string()),
    availability: v.optional(v.string()),
    avatarUrl: v.optional(v.string()),
    coverUrl: v.optional(v.string()),
    links: v.object({
      linkedin: v.optional(v.string()),
      github: v.optional(v.string()),
      twitter: v.optional(v.string()),
      instagram: v.optional(v.string()),
      website: v.optional(v.string()),
      dribbble: v.optional(v.string()),
      behance: v.optional(v.string()),
      youtube: v.optional(v.string()),
    }),
    contactEmail: v.optional(v.string()),
    whatsappNumber: v.optional(v.string()),
    bookingUrl: v.optional(v.string()),
    openToTags: v.optional(v.array(v.string())),
  })
  .index("by_portfolioId", ["portfolioId"]),

  skills: defineTable({
    portfolioId: v.id("portfolios"),
    name: v.string(),
    category: v.optional(v.string()),    // "technical" | "tools" | "soft" | "language"
    proficiency: v.optional(v.string()), // "beginner" | "intermediate" | "advanced" | "expert"
    displayOrder: v.number(),
  })
  .index("by_portfolioId", ["portfolioId"]),

  experience: defineTable({
    portfolioId: v.id("portfolios"),
    jobTitle: v.string(),
    companyName: v.string(),
    employmentType: v.optional(v.string()),
    location: v.optional(v.string()),
    isRemote: v.boolean(),
    startMonth: v.optional(v.number()),
    startYear: v.number(),
    endMonth: v.optional(v.number()),
    endYear: v.optional(v.number()),
    isCurrent: v.boolean(),
    description: v.optional(v.string()),
    highlights: v.optional(v.array(v.string())),
    companyLogoUrl: v.optional(v.string()),
    displayOrder: v.number(),
  })
  .index("by_portfolioId", ["portfolioId"]),

  education: defineTable({
    portfolioId: v.id("portfolios"),
    degree: v.string(),
    institution: v.string(),
    startYear: v.optional(v.number()),
    endYear: v.optional(v.number()),
    isOngoing: v.boolean(),
    grade: v.optional(v.string()),
    activities: v.optional(v.string()),
    institutionLogoUrl: v.optional(v.string()),
    displayOrder: v.number(),
  })
  .index("by_portfolioId", ["portfolioId"]),

  projects: defineTable({
    portfolioId: v.id("portfolios"),
    title: v.string(),
    tagline: v.optional(v.string()),
    problem: v.optional(v.string()),
    yourRole: v.optional(v.string()),
    outcome: v.optional(v.string()),
    toolsUsed: v.optional(v.array(v.string())),
    liveUrl: v.optional(v.string()),
    caseStudyUrl: v.optional(v.string()),
    images: v.optional(v.array(v.string())),
    isFeatured: v.boolean(),
    displayOrder: v.number(),
  })
  .index("by_portfolioId", ["portfolioId"]),

  achievements: defineTable({
    portfolioId: v.id("portfolios"),
    title: v.string(),
    issuer: v.optional(v.string()),
    awardedAt: v.optional(v.number()),   // unix timestamp
    description: v.optional(v.string()),
    badgeUrl: v.optional(v.string()),
    displayOrder: v.number(),
  })
  .index("by_portfolioId", ["portfolioId"]),

  testimonials: defineTable({
    portfolioId: v.id("portfolios"),
    quote: v.string(),
    personName: v.string(),
    personTitle: v.optional(v.string()),
    personCompany: v.optional(v.string()),
    personPhotoUrl: v.optional(v.string()),
    relation: v.optional(v.string()),
    isFeatured: v.boolean(),
    isApproved: v.boolean(),
    requestToken: v.optional(v.string()),
    displayOrder: v.number(),
  })
  .index("by_portfolioId", ["portfolioId"])
  .index("by_requestToken", ["requestToken"]),

  blogPosts: defineTable({
    portfolioId: v.id("portfolios"),
    title: v.string(),
    slug: v.string(),
    content: v.optional(v.string()),     // markdown
    coverImageUrl: v.optional(v.string()),
    tags: v.optional(v.array(v.string())),
    status: v.string(),                  // "draft" | "published"
    publishedAt: v.optional(v.number()),
    readingTimeMins: v.optional(v.number()),
    views: v.number(),
  })
  .index("by_portfolioId", ["portfolioId"])
  .index("by_portfolioId_slug", ["portfolioId", "slug"]),

  galleryImages: defineTable({
    portfolioId: v.id("portfolios"),
    imageUrl: v.string(),
    caption: v.optional(v.string()),
    altText: v.optional(v.string()),
    layoutStyle: v.string(),             // "grid" | "masonry" | "slideshow"
    displayOrder: v.number(),
  })
  .index("by_portfolioId", ["portfolioId"]),

  pageViews: defineTable({
    portfolioId: v.id("portfolios"),
    visitorId: v.optional(v.string()),
    referrer: v.optional(v.string()),
    countryCode: v.optional(v.string()),
    city: v.optional(v.string()),
    deviceType: v.optional(v.string()),
    viewedAt: v.number(),               // unix timestamp
  })
  .index("by_portfolioId", ["portfolioId"])
  .index("by_portfolioId_viewedAt", ["portfolioId", "viewedAt"]),

  agentSessions: defineTable({
    userId: v.string(),
    portfolioId: v.optional(v.id("portfolios")),
    messages: v.array(v.object({
      role: v.string(),                  // "user" | "assistant"
      content: v.string(),
      ts: v.number(),
    })),
    currentStep: v.optional(v.string()),
    completionPct: v.number(),
  })
  .index("by_userId", ["userId"]),

});
```

---

## CODING RULES

### General
- TypeScript strict mode on — `"strict": true` in tsconfig.
- No `any` types. Ever. Use `unknown` and narrow it, or define a proper type.
- All async functions must have explicit return types.
- No console.log in production code. Use a proper logger or remove before commit.

### Convex
- All DB reads → Convex `query` functions.
- All DB writes → Convex `mutation` functions.
- All long-running or AI tasks → Convex `action` functions.
- Never call OpenRouter or any external API from inside a `query` or `mutation`. Use `action` for that.
- Always use `v.id("tableName")` for foreign key fields, not `v.string()`.
- Use `.index()` on every field you filter or sort by. Never do a full table scan.
- Keep all business logic in Convex functions — not in Next.js API routes.

### Next.js
- Use App Router only. No `pages/` directory.
- Server Components by default. Add `"use client"` only when you need interactivity (useState, useEffect, event handlers).
- Never fetch Convex directly from a Server Component — use `preloadQuery` or pass data as props.
- Use `next/image` for all images — never a raw `<img>` tag.
- Use `next/link` for all internal navigation — never `<a>` for internal links.
- Check all the new features of Next.js 16 and then proceed

### Styling
- Tailwind only
- Use shadcn/ui components as the base. Extend with Tailwind classes.
- Mobile-first responsive design on every component.
- Dark mode support on every component using Tailwind's `dark:` prefix.

### Auth (BetterAuth)
- Protect all dashboard routes via middleware — never trust client-side auth checks alone.
- Also add support for login with Google
- Store only the BetterAuth `userId` string in Convex (not the full user object).
- Never store passwords or tokens in Convex tables.

### AI (OpenRouter)
- All OpenRouter calls go through `lib/openrouter.ts` — never call the API directly from a component.
- Default model: `google/gemma-4-26b-a4b-it:free`.
- Always stream responses for any user-facing AI generation.
- System prompt and user prompt must always be separate — never concatenate them into one string.
- Cap `max_tokens` at 1000 for short generations (bio, tagline), 3000 for blog posts.

### File & Folder Naming
- Components: PascalCase (`EditorSidebar.tsx`)
- Convex functions: camelCase (`getUserPortfolio.ts`)
- Pages: lowercase with hyphens in folder name (`app/(dashboard)/editor/page.tsx`)
- Utility functions: camelCase (`lib/formatDate.ts`)
- One component per file. No barrel `index.ts` files unless explicitly needed.

---

## PATH-BASED ROUTING

Public portfolios are served at `yourdomain.com/[slug]`.

Routing is handled natively by Next.js App Router via `app/[slug]/page.tsx`. The `proxy.ts` only handles auth protection for dashboard routes.

```ts
// Example: folio.app/rahul-sharma → app/[slug]/page.tsx with slug="rahul-sharma"
// Looks up portfolio by slug in Convex → renders the template
```

---

## MVP BUILD ORDER

Build in this exact sequence. Do not jump ahead.

1. **Project init** — install Convex, BetterAuth, OpenRouter SDK.
2. **Convex schema** — paste the schema above into `convex/schema.ts`, run `npx convex dev` to sync.
3. **Auth** — BetterAuth setup with Convex adapter. Login + signup pages. Middleware protection.
4. **Onboarding flow** — collect name, profession, goal. Create `portfolios` + `profiles` records in Convex.
5. **Dashboard shell** — sidebar nav, section list with completion indicators.
6. **Profile editor** — edit headline, bio, avatar upload, links.
7. **AI bio writer** — OpenRouter streaming call, 3 tone variants, user confirms before saving.
8. **Experience editor** — add/edit/delete/reorder experience entries.
9. **Skills editor** — tag input with category + proficiency.
10. **Projects editor** — card-based add/edit with image upload.
11. **Public portfolio rendering** — read-only page at `/[slug]`, 2 templates minimum.
12. **~~Subdomain routing~~** — DROPPED. Using path-based `/[slug]` routing instead (handled by Next.js App Router).
13. **Publish flow** — validation check, confirm dialog, set `isPublished: true`.
14. **Analytics** — log `pageViews` on every public portfolio visit, dashboard view count.

Do not start step N+1 until step N is working and committed.

---

## WHAT NOT TO BUILD IN MVP

Skip these until v2:
- Blog post editor
- Gallery section
- Testimonial request links
- Custom domain support
- PDF resume export
- Multilingual profiles
- Share card / OG image generator

---

## ENVIRONMENT VARIABLES

Expect these in `.env.local`. Never hardcode values. Never commit this file.

```
NEXT_PUBLIC_CONVEX_URL=
CONVEX_DEPLOY_KEY=
BETTER_AUTH_SECRET=
BETTER_AUTH_URL=
OPENROUTER_API_KEY=
NEXT_PUBLIC_APP_DOMAIN=          # e.g. folio.app
```

### Agent Notes

- BetterAuth runs inside Convex too. If auth throws `You are using the default secret`, check `npx convex env list`; local `.env.local` values are not automatically present in the Convex deployment. Set `BETTER_AUTH_SECRET`, `BETTER_AUTH_URL`, `SITE_URL`, `GOOGLE_CLIENT_ID`, and `GOOGLE_CLIENT_SECRET` in Convex env before testing auth. `SITE_URL` should be the app origin such as `http://localhost:3000`. Do not try to set `CONVEX_SITE_URL`; Convex provides it as a built-in env var and rejects overrides.
- This machine/network can return TLS errors for external HTTPS from Node/Turbopack (`self-signed certificate`, Google Fonts fetch failure). Keep `experimental.turbopackUseSystemTlsCerts: true` in `next.config.mjs`; Convex CLI may still need a working system CA/network before env pushes.

---

## WHEN STUCK

- Convex docs: https://docs.convex.dev
- BetterAuth docs: https://www.better-auth.com/docs
- OpenRouter docs: https://openrouter.ai/docs
- shadcn docs: https://ui.shadcn.com/docs
- If a package version conflict arises, always prefer the version compatible with Next.js latest stable.

If u complete any task, u can delete or edit that task from this file itself so other agent can get context of what happpened and whats remaining
