# Folio

**Folio** is a modern, intuitive portfolio builder designed for creators, freelancers, and professionals who want a polished online presence without writing code.

Build a professional portfolio in minutes with guided setup, AI-powered content generation, and seamless publishing.

## ✨ Features

- **Guided Onboarding**: A step-by-step flow to turn your name, profession, and goals into a complete starting portfolio.
- **AI Writing Assistant**: Generate compelling bio variants with tone controls (Professional, Casual, Punchy) powered by AI.
- **Section-Based Editor**: Easily manage your Profile, Skills, Experience, Education, Projects, and Achievements.
- **Customizable Templates**: Choose from beautiful, responsive templates and customize themes to match your brand.
- **Live Publishing**: Serve your portfolio from a clean, memorable URL (e.g., `/your-name`).
- **Built-in Analytics**: Track public views and engagement to see when your portfolio gets attention.
- **Responsive Design**: Portfolios look great on all devices, from mobile to desktop.

## 🛠️ Tech Stack

- **Framework**: [Next.js 16](https://nextjs.org/) (App Router)
- **Backend**: [Convex](https://www.convex.dev/) (Real-time database and serverless functions)
- **Authentication**: [Better Auth](https://better-auth.com/)
- **AI Generation**: [OpenRouter](https://openrouter.ai/) (using `google/gemma-4-26b-a4b-it`)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/) & [shadcn/ui](https://ui.shadcn.com/)
- **Icons**: [Phosphor Icons](https://phosphoricons.com/)

## 🚀 Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) (v20+)
- [Bun](https://bun.sh/) (preferred) or npm/yarn/pnpm

### Installation

1.  **Clone the repository**:
    ```bash
    git clone https://github.com/your-username/folio.git
    cd folio
    ```

2.  **Install dependencies**:
    ```bash
    bun install
    ```

3.  **Setup Environment Variables**:
    Create a `.env.local` file in the root directory and add the following:

    ```env
    # Convex
    NEXT_PUBLIC_CONVEX_URL=your_convex_url
    NEXT_PUBLIC_CONVEX_SITE_URL=your_convex_site_url

    # Better Auth
    BETTER_AUTH_SECRET=your_better_auth_secret
    BETTER_AUTH_URL=http://localhost:3000

    # Google Auth (optional for social login)
    GOOGLE_CLIENT_ID=your_google_client_id
    GOOGLE_CLIENT_SECRET=your_google_client_secret

    # OpenRouter (AI)
    OPENROUTER_API_KEY=your_openrouter_api_key
    ```

4.  **Setup Convex**:
    ```bash
    bun run dev:convex
    ```
    This will initialize Convex and start the development dashboard.

### Running the App

Start the development server:

```bash
bun run dev
```

The app will be available at `http://localhost:3000`.

## 📁 Project Structure

- `app/`: Next.js App Router routes and pages.
  - `(auth)/`: Authentication routes (login, signup).
  - `(dashboard)/`: Portfolio editor and user dashboard.
  - `[slug]/`: Public portfolio rendering.
  - `api/`: API routes (AI, Auth).
- `components/`: UI components.
  - `editor/`: Components specifically for the portfolio builder.
  - `portfolio/`: Template components for public portfolios.
  - `ui/`: Base shadcn/ui components.
- `convex/`: Backend schema and functions.
- `lib/`: Shared utility functions and API clients.

## 📜 Scripts

- `dev`: Start Next.js development server.
- `dev:convex`: Start Convex development server.
- `build`: Build for production.
- `start`: Start production server.
- `lint`: Run ESLint.
- `format`: Format code with Prettier.
- `typecheck`: Run TypeScript type check.

---

Built with ❤️ for creators.
