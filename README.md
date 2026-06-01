# Folio - Professional Portfolio Builder

Folio is a modern, AI-powered portfolio builder designed to help professionals showcase their work, experience, and achievements with ease. It provides a seamless interface for managing all aspects of a professional online presence.

## 🚀 Features

- **AI Bio Writer**: Generate compelling, professionally tailored bios using OpenRouter-powered AI.
- **Comprehensive Portfolio Management**: 
  - Manage profiles, skills, work experience, and education.
  - Showcase projects with detailed descriptions and images.
  - Track achievements and testimonials.
  - Built-in blog and gallery features.
- **Customizable Themes**: Choose from templates (like MinimalPro) and customize accent colors, fonts, and dark mode settings.
- **Real-time Analytics**: Built-in page view tracking and visitor insights.
- **Seamless Onboarding**: A guided experience for new users to set up their portfolio quickly.
- **Secure Authentication**: Powered by Better Auth with support for email/password and Google social login.
- **Performance First**: Built with Next.js 16 and Convex for a fast, reactive experience.

## 🛠 Tech Stack

- **Framework**: [Next.js 16](https://nextjs.org/) (App Router)
- **Database & Backend**: [Convex](https://www.convex.dev/)
- **Authentication**: [Better Auth](https://www.better-auth.com/)
- **Styling**: [Tailwind CSS 4](https://tailwindcss.com/), [shadcn/ui](https://ui.shadcn.com/)
- **AI Integration**: [OpenRouter](https://openrouter.ai/)
- **Icons**: [Phosphor Icons](https://phosphoricons.com/)

## 🏁 Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) (v18 or later recommended)
- [Bun](https://bun.sh/) (preferred package manager)
- A [Convex](https://www.convex.dev/) account
- An [OpenRouter](https://openrouter.ai/) API key

### Installation

1. Clone the repository:
   ```bash
   git clone <your-repo-url>
   cd folio
   ```

2. Install dependencies:
   ```bash
   bun install
   ```

3. Set up environment variables:
   Create a `.env.local` file in the root directory and add the following:
   ```env
   # Convex
   NEXT_PUBLIC_CONVEX_URL=your_convex_url
   NEXT_PUBLIC_CONVEX_SITE_URL=your_convex_site_url

   # Better Auth
   BETTER_AUTH_SECRET=your_better_auth_secret
   BETTER_AUTH_URL=http://localhost:3000
   GOOGLE_CLIENT_ID=your_google_client_id
   GOOGLE_CLIENT_SECRET=your_google_client_secret

   # AI
   OPENROUTER_API_KEY=your_openrouter_api_key
   ```

4. Run the development server:
   ```bash
   # Terminal 1: Next.js dev server
   bun run dev

   # Terminal 2: Convex dev server
   bun run dev:convex
   ```

5. Open [http://localhost:3000](http://localhost:3000) in your browser.

## 📁 Project Structure

- `app/`: Next.js App Router pages and API routes.
- `components/`: Reusable UI components and feature-specific sections.
- `convex/`: Backend schema, functions, and authentication configuration.
- `lib/`: Shared utilities, auth clients, and AI integration logic.
- `public/`: Static assets.

## 📄 License

This project is licensed under the MIT License.
