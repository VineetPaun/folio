# Folio 🎨

**Folio** is an AI-powered portfolio builder designed for creators, freelancers, and professionals. It streamlines the process of creating a professional online presence through guided onboarding, AI-assisted content generation, and seamless live publishing.

## 🚀 Key Features

- **Guided Onboarding**: A step-by-step flow that turns your basic info into a structured starting portfolio.
- **AI Writing Assistant**: Leverage AI (via OpenRouter) to generate compelling bios with multiple tone options (Professional, Casual, Punchy).
- **Completion Tracking**: Real-time progress bar shows how close your portfolio is to being "ready for hire."
- **Section-Based Editor**: Granular control over individual sections:
  - **👤 Profile**: Headline, bio, and social links.
  - **💼 Experience**: Detailed work history and achievements.
  - **🎓 Education**: Academic background and certifications.
  - **🛠️ Skills**: Categorized technical and soft skills.
  - **📁 Projects**: Portfolio showcase with tags and links.
  - **🏆 Achievements**: Awards and specialized recognitions.
- **Live Publishing**: Publish your portfolio instantly to a clean, memorable public URL (e.g., `/rahul-sharma`).
- **Real-Time Analytics**: Built-in tracking to monitor page views and visitor engagement.

## 🛠️ Tech Stack

- **Framework**: [Next.js 16](https://nextjs.org/) (App Router, Turbopack)
- **Database & Backend**: [Convex](https://www.convex.dev/) (Real-time backend, schema-driven)
- **Authentication**: [Better Auth](https://www.better-auth.com/) (Integrated with Convex)
- **AI Integration**: [OpenRouter](https://openrouter.ai/) (Utilizing models like Gemma)
- **Styling**: [Tailwind CSS 4](https://tailwindcss.com/), [shadcn/ui](https://ui.shadcn.com/)
- **Icons**: [Phosphor Icons](https://phosphoricons.com/)
- **Language**: [TypeScript](https://www.typescriptlang.org/)

## 📂 Project Structure

```text
├── app/                  # Next.js App Router
│   ├── (auth)/           # Authentication routes (Login/Signup)
│   ├── (dashboard)/      # Protected editor and analytics routes
│   ├── [slug]/           # Dynamic public portfolio pages
│   └── api/              # Internal API routes (AI, etc.)
├── components/           # UI Components
│   ├── editor/           # Dashboard-specific components
│   ├── portfolio/        # Public-facing portfolio templates
│   ├── shared/           # Common UI elements
│   └── ui/               # shadcn/ui primitives
├── convex/               # Backend Logic
│   ├── sections/         # Individual portfolio section logic
│   ├── schema.ts         # Central database definition
│   └── auth.ts           # Authentication configuration
├── lib/                  # Shared utilities (Auth, AI, API clients)
└── public/               # Static assets
```

## 🏁 Getting Started

### 1. Prerequisites
- [Node.js](https://nodejs.org/) (LTS recommended)
- [Bun](https://bun.sh/) (Optional, but recommended for speed)

### 2. Clone and Install
```bash
git clone <repository-url>
cd folio
bun install # or npm install
```

### 3. Environment Setup
Create a `.env.local` file in the root directory and add the following:

```env
# Convex (Get these from your Convex dashboard)
CONVEX_DEPLOYMENT=...
NEXT_PUBLIC_CONVEX_URL=...
NEXT_PUBLIC_CONVEX_SITE_URL=...

# OpenRouter (For AI Features)
OPENROUTER_API_KEY=...

# Better Auth (Secret for session signing)
BETTER_AUTH_SECRET=...
BETTER_AUTH_URL=http://localhost:3000
```

### 4. Run the Development Server

Start the Convex backend in one terminal:
```bash
npx convex dev
```

Start the Next.js frontend in another terminal:
```bash
bun dev # or npm run dev
```

The app should now be running at [http://localhost:3000](http://localhost:3000).

## 🏗️ Scripts

- `bun dev`: Runs Next.js with Turbopack enabled.
- `bun dev:convex`: Shortcut to run `npx convex dev`.
- `bun build`: Builds the application for production.
- `bun start`: Starts the production server.
- `bun lint`: Runs ESLint for code quality checks.
- `bun format`: Formats code using Prettier.
- `bun typecheck`: Runs TypeScript compiler checks.

## 📄 License

This project is private and intended for internal use.
