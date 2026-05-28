# Folio

**Folio** is a modern, AI-powered portfolio builder designed for professionals and non-developers to showcase their work, experience, and achievements with ease. Create a polished, trust-building portfolio in minutes by simply answering a few guided questions.

Built with Next.js, Convex, and Better Auth, Folio delivers a seamless, high-performance experience for creators and a beautiful, fast interface for visitors.

## 🚀 Key Features

- **Guided Onboarding:** Turn your name, profession, goals, and links into a complete starting portfolio through a simple guided flow.
- **AI-Powered Writing:** Generate compelling professional bios in professional, casual, or punchy tones using integrated AI help (powered by OpenRouter).
- **Dynamic Portfolio Pages:** Instantly publish your portfolio at a clean, memorable public URL path (e.g., `folio.app/[your-slug]`).
- **Rich Content Sections:**
  - **Profile:** Manage your professional identity, avatar, and social presence.
  - **Experience & Education:** Showcase your career path and academic background with intuitive editors.
  - **Projects:** Highlight your best work with detailed descriptions, tool tags, and images.
  - **Skills:** Visualize your expertise with categorized skill sets and proficiency levels.
  - **Achievements:** Display your awards, certifications, and recognitions.
- **Built-in Analytics:** Track page views and visitor demographics in real-time to see when your portfolio gets attention.
- **Modern UI/UX:** A beautiful, responsive interface crafted with Tailwind CSS v4 and shadcn/ui, featuring full dark mode support.
- **Secure Authentication:** Robust auth powered by Better Auth, including support for Google login.
- **Real-time Backend:** Leveraging Convex for instant data synchronization and serverless efficiency.

## 🛠️ Tech Stack

- **Framework:** [Next.js 16](https://nextjs.org/) (App Router)
- **Backend & Database:** [Convex](https://www.convex.dev/)
- **Authentication:** [Better Auth](https://www.better-auth.com/) (with Convex adapter)
- **AI Integration:** [OpenRouter SDK](https://openrouter.ai/) (Model: `google/gemma-4-26b-a4b-it:free`)
- **Styling:** [Tailwind CSS v4](https://tailwindcss.com/) & [shadcn/ui](https://ui.shadcn.com/)
- **Icons:** [Phosphor Icons](https://phosphoricons.com/)
- **Language:** [TypeScript](https://www.typescriptlang.org/) (Strict Mode)
- **Runtime:** [Bun](https://bun.sh/) (recommended)

## 🏁 Getting Started

### Prerequisites

- [Bun](https://bun.sh/) installed on your machine.
- A [Convex](https://www.convex.dev/) account.
- An [OpenRouter](https://openrouter.ai/) API key for AI features.

### Installation

1.  **Clone the repository:**
    ```bash
    git clone https://github.com/your-username/folio.git
    cd folio
    ```

2.  **Install dependencies:**
    ```bash
    bun install
    ```

3.  **Setup Environment Variables:**
    Create a `.env.local` file in the root directory and add the following:
    ```env
    NEXT_PUBLIC_CONVEX_URL=your_convex_url
    OPENROUTER_API_KEY=your_openrouter_api_key
    BETTER_AUTH_SECRET=your_auth_secret
    BETTER_AUTH_URL=http://localhost:3000
    NEXT_PUBLIC_APP_DOMAIN=localhost:3000
    ```

    *Note: You must also set these variables (except `NEXT_PUBLIC_*`) in your Convex deployment using `npx convex env set`.*

4.  **Connect Convex:**
    ```bash
    npx convex dev
    ```

### Running Locally

To start the development server:

```bash
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## 📁 Project Structure

- `app/`: Next.js App Router routes and page components.
  - `(auth)/`: Login and signup pages.
  - `(dashboard)/`: Authenticated user dashboard, onboarding, editor, and analytics.
  - `[slug]/`: Public portfolio pages using path-based routing.
- `convex/`: All backend logic, schema, mutations, and queries.
- `components/`: Reusable UI components.
  - `editor/`: Dashboard-specific editor components.
  - `portfolio/`: Public-facing portfolio templates.
  - `ui/`: shadcn/ui base components.
- `lib/`: Utility functions and shared logic (Auth, AI client, etc.).
- `public/`: Static assets.

## 📜 Scripts

- `bun dev`: Starts the Next.js development server.
- `bun dev:convex`: Runs the Convex development server.
- `bun build`: Builds the application for production.
- `bun lint`: Runs ESLint for code quality.
- `bun format`: Formats code using Prettier.
- `bun typecheck`: Runs TypeScript type checking.

## 📄 License

This project is licensed under the MIT License.
