# Folio - Modern Portfolio Builder

Folio is a powerful, modern platform for creating and managing professional portfolios. Built with Next.js, Convex, and Better Auth, it offers a seamless experience for developers and creatives to showcase their work.

## 🚀 Features

- **AI-Powered Bio Writing**: Generate compelling professional bios using OpenRouter integration.
- **Dynamic Portfolio Sections**: Manage your Experience, Projects, Skills, Education, and Achievements with ease.
- **Analytics**: Track views and engagement on your portfolio.
- **Customizable Templates**: Beautiful, responsive themes like "MinimalPro" to showcase your brand.
- **Authentication**: Secure login and signup powered by Better Auth.
- **Real-time Backend**: Powered by Convex for instant updates and data consistency.

## 🛠️ Tech Stack

- **Framework**: [Next.js](https://nextjs.org/)
- **Database & Backend**: [Convex](https://www.convex.dev/)
- **Authentication**: [Better Auth](https://www.better-auth.com/)
- **Styling**: [Tailwind CSS 4](https://tailwindcss.com/)
- **UI Components**: [shadcn/ui](https://ui.shadcn.com/)
- **AI Integration**: [OpenRouter](https://openrouter.ai/)
- **Icons**: [Phosphor Icons](https://phosphoricons.com/)

## 🏁 Getting Started

### Prerequisites

- [Bun](https://bun.sh/) installed on your machine.
- A [Convex](https://www.convex.dev/) account.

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

3. Set up environment variables:
   Create a `.env.local` file in the root directory and add the following:
   ```env
   # Convex
   NEXT_PUBLIC_CONVEX_URL=your_convex_deployment_url
   NEXT_PUBLIC_CONVEX_SITE_URL=your_convex_site_url

   # Better Auth
   BETTER_AUTH_URL=http://localhost:3000
   BETTER_AUTH_SECRET=your_better_auth_secret

   # Social Providers (Optional/Required based on config)
   GOOGLE_CLIENT_ID=your_google_client_id
   GOOGLE_CLIENT_SECRET=your_google_client_secret

   # AI Integration
   OPENROUTER_API_KEY=your_openrouter_api_key
   ```

4. Start the Convex development server:
   ```bash
   bun run dev:convex
   ```

5. Run the development server:
   ```bash
   bun run dev
   ```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## 📁 Project Structure

- `app/`: Next.js App Router pages and layouts.
- `components/`: React components, including `ui/` from shadcn.
- `convex/`: Backend schema and functions.
- `lib/`: Shared utility functions and client configurations.
- `public/`: Static assets.

## 📜 Scripts

- `bun run dev`: Starts the Next.js development server.
- `bun run dev:convex`: Starts the Convex development server.
- `bun run build`: Builds the application for production.
- `bun run lint`: Runs ESLint for code quality checks.
- `bun run format`: Formats code using Prettier.
- `bun run typecheck`: Performs TypeScript type checking.

## 📄 License

[MIT](LICENSE)
