# Folio

Folio is a modern, AI-powered portfolio builder designed to help professionals showcase their work, skills, and achievements with ease. Built with Next.js, Convex, and AI integration, Folio offers a seamless experience for creating and publishing stunning portfolios.

## ✨ Features

-   **AI Bio Writer:** Effortlessly generate professional, casual, or punchy bios using integrated AI via OpenRouter.
-   **Comprehensive Sections:** Manage your Profile, Experience, Education, Skills, Projects, Achievements, and more.
-   **Dynamic Portfolios:** Automatically generated portfolio pages with customizable themes and templates.
-   **Analytics Dashboard:** Track page views and visitor insights.
-   **Onboarding Flow:** Smooth onboarding process to get your portfolio up and running quickly.
-   **Publishing Control:** Easily publish or unpublish your portfolio to the web.
-   **Social Links Integration:** Connect all your professional and social profiles in one place.

## 🚀 Tech Stack

-   **Frontend:** [Next.js 16](https://nextjs.org/) (App Router), [React 19](https://reactjs.org/)
-   **Styling:** [Tailwind CSS 4](https://tailwindcss.com/), [Shadcn UI](https://ui.shadcn.com/)
-   **Backend & Database:** [Convex](https://www.convex.dev/)
-   **Authentication:** [Better Auth](https://better-auth.com/)
-   **AI Integration:** [OpenRouter SDK](https://openrouter.ai/)
-   **Icons:** [Phosphor Icons](https://phosphoricons.com/)

## 🛠️ Getting Started

### Prerequisites

-   [Bun](https://bun.sh/) installed.
-   A [Convex](https://www.convex.dev/) account.
-   An [OpenRouter](https://openrouter.ai/) API key (for AI features).

### Installation

1.  Clone the repository:
    ```bash
    git clone https://github.com/your-username/folio.git
    cd folio
    ```

2.  Install dependencies:
    ```bash
    bun install
    ```

3.  Set up environment variables:
    Create a `.env.local` file in the root directory and add the following:
    ```env
    # Better Auth
    BETTER_AUTH_SECRET=your_secret_here
    BETTER_AUTH_URL=http://localhost:3000
    SITE_URL=http://localhost:3000
    GOOGLE_CLIENT_ID=your_google_client_id
    GOOGLE_CLIENT_SECRET=your_google_client_secret

    # Convex
    NEXT_PUBLIC_CONVEX_URL=your_convex_url_here

    # AI
    OPENROUTER_API_KEY=your_openrouter_api_key_here

    # App
    NEXT_PUBLIC_APP_DOMAIN=localhost:3000
    ```
    *Note: For Convex, you'll also need to set these in your Convex dashboard if you're deploying.*

4.  Start the development server:
    ```bash
    bun run dev
    ```

5.  In a separate terminal, start the Convex development server:
    ```bash
    bun run dev:convex
    ```

## 📜 Scripts

-   `bun run dev`: Starts the Next.js development server.
-   `bun run dev:convex`: Starts the Convex development server.
-   `bun run build`: Builds the application for production.
-   `bun run start`: Starts the production server.
-   `bun run lint`: Runs ESLint for code quality.
-   `bun run format`: Formats code using Prettier.
-   `bun run typecheck`: Runs TypeScript type checking.

## 📁 Project Structure

-   `app/`: Next.js App Router pages and layouts.
-   `components/`: Reusable UI components and section editors.
-   `convex/`: Backend schema and functions.
-   `lib/`: Shared utilities and client configurations.
-   `public/`: Static assets.

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📄 License

This project is licensed under the MIT License.
