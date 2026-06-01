# Folio — Portfolio Builder for Non-Developers

Folio is a polished, AI-assisted portfolio builder designed to help creators, freelancers, and professionals showcase their work without needing to code. It provides a guided onboarding experience, AI-powered writing tools, and a dashboard to manage every aspect of a professional online presence.

## 🚀 Features

- **Guided Onboarding:** A step-by-step flow to turn your background and goals into a complete starting portfolio.
- **AI Writing Assistant:** Generate professional, casual, or punchy bio variants using OpenRouter-powered AI.
- **Section-Based Editor:** Granular control over Experience, Education, Projects, Skills, and Achievements.
- **Live Publishing:** Instantly publish your portfolio to a unique, clean URL (e.g., `/rahul-sharma`).
- **Built-in Analytics:** Track page views and engagement directly from your dashboard.
- **Customizable Templates:** Choose from polished templates like "Minimal Pro" with custom accent colors and dark mode support.
- **Robust Backend:** Powered by Convex for real-time updates and secure data management.
- **Secure Authentication:** Integrated with Better Auth for a seamless login and signup experience.

## 🛠️ Tech Stack

- **Framework:** [Next.js 15+](https://nextjs.org/) (App Router, React 19)
- **Backend & Database:** [Convex](https://www.convex.dev/)
- **Authentication:** [Better Auth](https://www.better-auth.com/)
- **Styling:** [Tailwind CSS 4.0](https://tailwindcss.com/) & [Shadcn UI](https://ui.shadcn.com/)
- **AI Integration:** [OpenRouter](https://openrouter.ai/)
- **Icons:** [Phosphor Icons](https://phosphoricons.com/)

## 🏁 Getting Started

### Prerequisites

- [Bun](https://bun.sh/) (recommended) or Node.js
- A Convex account
- Better Auth configuration
- OpenRouter API key (for AI features)

### Installation

1. **Clone the repository:**
   ```bash
   git clone https://github.com/your-username/folio.git
   cd folio
   ```

2. **Install dependencies:**
   ```bash
   bun install
   ```

3. **Set up environment variables:**
   Create a `.env.local` file and add your credentials:
   ```env
   # Convex
   CONVEX_DEPLOYMENT=...
   NEXT_PUBLIC_CONVEX_URL=...

   # Better Auth
   BETTER_AUTH_SECRET=...
   BETTER_AUTH_URL=...

   # OpenRouter (for AI features)
   OPENROUTER_API_KEY=...
   ```

4. **Run the development server:**
   ```bash
   # In one terminal, start the Next.js app
   bun dev

   # In another terminal, start the Convex dev server
   bun dev:convex
   ```

5. **Open [http://localhost:3000](http://localhost:3000)** in your browser.

## 📂 Project Structure

```text
├── app/                  # Next.js App Router (Pages & API routes)
│   ├── (auth)/           # Login and Signup pages
│   ├── (dashboard)/      # Dashboard, Editor, and Analytics
│   ├── [slug]/           # Public portfolio routes
│   └── api/              # Internal API endpoints (AI, Auth)
├── components/           # UI and Feature components
│   ├── editor/           # Dashboard editor sections
│   ├── portfolio/        # Portfolio templates
│   ├── shared/           # Reusable business logic components
│   └── ui/               # Base UI components (Shadcn)
├── convex/               # Convex backend (Schema, Functions, Auth)
│   └── sections/         # Data-specific mutations and queries
├── lib/                  # Shared utilities and SDK clients
└── public/               # Static assets
```

## 📄 License

This project is licensed under the MIT License.
