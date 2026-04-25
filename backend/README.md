# ReplyIQ Backend

AI-powered review response SaaS API.

## Features
- AI Reply Generation (Claude Haiku)
- Review Lifecycle Management (Google, Yelp, Tripadvisor)
- Automated Workflows (node-cron)
- Multi-tenant Auth (Supabase)
- Stripe Billing Integration

## Tech Stack
- Fastify + TypeScript
- Prisma + PostgreSQL
- Anthropic Claude AI
- Resend + Slack Integration

## Getting Started
1. `cd backend`
2. `npm install`
3. Set up `.env` from `.env.example`
4. `npm run prisma:generate`
5. `npm run dev`
