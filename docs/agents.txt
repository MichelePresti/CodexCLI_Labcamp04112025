# Instructions for AI Agents

## Project Overview
- Stack: Node.js (Express) + React (Vite)
- Database: (none by default) — safe to add SQLite/Postgres in features
- Observability: OpenTelemetry hooks planned

## Build & Test
- API: npm run dev (nodemon), npm test (Jest)
- Web: npm run dev (Vite), npm run test (Vitest)

## Code Style
- Prefer TypeScript on the web, JavaScript in API unless migrating
- ESLint + Prettier (you may add configs)
- Commit messages: Conventional Commits

## Security/Quality
- No secrets in code; use .env
- Harden auth using bcrypt/argon2 and signed JWT
- Use httpOnly, secure, sameSite=strict cookies
- Avoid user enumeration; rate-limit login
- Add unit tests for security fixes

## Architecture
- API at /api; web at /web
- Keep functions pure in utils where possible