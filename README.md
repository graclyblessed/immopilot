# Immopilot

Real Estate CRM & Marketing Platform built with Next.js 16.

## Features

- **Dashboard** - Analytics overview with stats cards, recent leads, activity feed
- **Lead Management** - Full CRM with search, filter, status tracking
- **AI Chatbot** - Create customizable chatbots for lead capture
- **Website Builder** - Build real estate websites with templates
- **Funnel Builder** - Visual marketing funnel creator
- **Courses** - Learning management system
- **Audits** - Website and property analysis
- **AI Calls** - Schedule automated AI-powered calls
- **Settings** - Profile, notifications, preferences, billing

## Tech Stack

- Next.js 16 with App Router
- TypeScript
- Prisma ORM with SQLite
- Tailwind CSS
- shadcn/ui Components
- Zustand for State Management
- NextAuth.js for Authentication

## Getting Started

1. Install dependencies:
   ```bash
   bun install
   ```

2. Set up the database:
   ```bash
   bun run db:push
   ```

3. Seed demo data:
   ```bash
   bun run prisma/seed.ts
   ```

4. Start the development server:
   ```bash
   bun run dev
   ```

5. Open [http://localhost:3000](http://localhost:3000)

## Demo Mode

The application runs in demo mode by default. No authentication required for testing.

## License

MIT
