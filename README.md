# Folio

Folio is a modern, AI-powered portfolio builder designed for professionals to showcase their work, experience, and achievements beautifully. Built with Next.js, Convex, and Better Auth.

## 🚀 Features

- **Personalized Portfolios**: Create a unique online presence with custom slugs and themes.
- **AI-Powered Bio**: Generate professional, casual, or punchy bios using integrated AI (via OpenRouter).
- **Comprehensive Sections**:
  - **Experience**: Detailed work history with company logos and highlights.
  - **Education**: Academic background and achievements.
  - **Projects**: Showcase your best work with toolsets, live links, and images.
  - **Skills**: Categorized skills with proficiency levels.
  - **Achievements**: Certifications and awards.
  - **Testimonials**: Manage and display social proof.
  - **Blog**: Share your thoughts with a built-in markdown-supported blog.
  - **Gallery**: Display your visual work in grid or masonry layouts.
- **Real-time Analytics**: Track page views, visitor locations, and device types.
- **Onboarding Flow**: Guided setup to get your portfolio up and running in minutes.
- **Responsive Design**: Optimized for all devices using Tailwind CSS 4 and shadcn/ui.

## 🛠️ Tech Stack

- **Framework**: [Next.js 16 (App Router)](https://nextjs.org/)
- **Backend & Database**: [Convex](https://www.convex.dev/)
- **Authentication**: [Better Auth](https://better-auth.com/)
- **Styling**: [Tailwind CSS 4](https://tailwindcss.com/) & [shadcn/ui](https://ui.shadcn.com/)
- **AI Integration**: [OpenRouter SDK](https://openrouter.ai/)
- **Icons**: [Phosphor Icons](https://phosphoricons.com/)

## 🏁 Getting Started

### Prerequisites

- Node.js (Latest LTS recommended)
- [Bun](https://bun.sh/) (recommended) or npm/yarn/pnpm
- A Convex account

### Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/your-username/folio.git
   cd folio
   ```

2. Install dependencies:
   ```bash
   bun install
   ```

3. Set up environment variables:
   Create a `.env.local` file in the root directory:

   ```env
   # Convex
   NEXT_PUBLIC_CONVEX_URL=your_convex_url
   NEXT_PUBLIC_CONVEX_SITE_URL=your_convex_site_url

   # Better Auth
   BETTER_AUTH_SECRET=your_better_auth_secret
   BETTER_AUTH_URL=http://localhost:3000

   # Social Providers (Google)
   GOOGLE_CLIENT_ID=your_google_client_id
   GOOGLE_CLIENT_SECRET=your_google_client_secret

   # AI Integration
   OPENROUTER_API_KEY=your_openrouter_api_key
   ```

4. Run the development server:

   Start the Convex development server (in one terminal):
   ```bash
   bun dev:convex
   ```

   Start the Next.js development server (in another terminal):
   ```bash
   bun dev
   ```

5. Open [http://localhost:3000](http://localhost:3000) in your browser.

## 📁 Project Structure

- `app/`: Next.js application routes, layouts, and API routes.
- `components/`: UI components, including `editor/` and `portfolio/` specific components.
- `convex/`: Backend functions (queries, mutations, actions), schema, and auth configuration.
- `lib/`: Shared utilities, auth clients, and AI integration logic.
- `public/`: Static assets like images and icons.

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📄 License

This project is licensed under the MIT License.
