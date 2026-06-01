# Folio

Folio is an AI-powered portfolio builder designed specifically for non-developers. It enables users to create a polished, professional portfolio through guided onboarding, AI writing assistance, and one-click publishing.

## ✨ Features

- **Guided Setup**: Transform your background, goals, and links into a complete starting portfolio.
- **AI Writing Help**: Generate compelling bios with tone controls (Professional, Casual, Punchy) powered by OpenRouter.
- **Interactive Editor**: Easily manage your profile, experience, education, skills, projects, and achievements.
- **Public Profiles**: Host your portfolio at a clean, shareable URL (e.g., `/your-slug`).
- **Built-in Analytics**: Track views and engagement for your public portfolio.
- **Modern Tech Stack**: Built with Next.js, Convex, and Better Auth for a seamless experience.

## 🛠️ Tech Stack

- **Frontend**: [Next.js 15+](https://nextjs.org/) (App Router), [React 19](https://react.dev/), [Tailwind CSS 4](https://tailwindcss.com/)
- **Backend & Database**: [Convex](https://www.convex.dev/)
- **Authentication**: [Better Auth](https://www.better-auth.com/)
- **UI Components**: [shadcn/ui](https://ui.shadcn.com/) & [Phosphor Icons](https://phosphoricons.com/)
- **AI Integration**: [OpenRouter SDK](https://openrouter.ai/)

## 🚀 Getting Started

### Prerequisites

- [Bun](https://bun.sh/) (recommended) or Node.js
- A [Convex](https://www.convex.dev/) account
- An [OpenRouter](https://openrouter.ai/) API key

### Installation

1. Clone the repository:
   ```bash
   git clone <repository-url>
   cd folio
   ```

2. Install dependencies:
   ```bash
   bun install
   ```

3. Configure environment variables (see [Environment Variables](#-environment-variables)).

### Development

Run the development server and Convex backend concurrently:

```bash
# Terminal 1: Next.js dev server
bun run dev

# Terminal 2: Convex dev server
bun run dev:convex
```

## 🔐 Environment Variables

Create a `.env.local` file in the root directory and add the following variables:

```env
# Next.js
NEXT_PUBLIC_CONVEX_URL=your_convex_url
NEXT_PUBLIC_CONVEX_SITE_URL=your_convex_site_url

# Better Auth
BETTER_AUTH_SECRET=your_secret
BETTER_AUTH_URL=http://localhost:3000
GOOGLE_CLIENT_ID=your_google_client_id
GOOGLE_CLIENT_SECRET=your_google_client_secret

# OpenRouter (AI)
OPENROUTER_API_KEY=your_openrouter_api_key
```

*Note: For Convex environment variables, you should also configure them in the Convex dashboard.*

## 📁 Project Structure

- `app/`: Next.js App Router (pages, layouts, and API routes).
- `components/`: React components, including `ui/` (shadcn) and `editor/` specifics.
- `convex/`: Backend schema, functions, and authentication logic.
- `lib/`: Utility functions and shared clients (Auth, OpenRouter).
- `public/`: Static assets.

## 📝 License

This project is licensed under the MIT License.
