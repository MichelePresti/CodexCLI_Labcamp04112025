# Codex Labcamp Sample Repo

Minimal repo for Codex CLI labs:
- Express API with intentionally weak auth.js (for Suggest/Auto Edit exercises)
- React client scaffold for multimodal “design to code”
- MCP-ready structure and AGENTS.md hierarchy
- GitHub Actions CI

## Prerequisites
- Node.js >= 18
- npm >= 8
- OpenAI Codex CLI installed: npm install -g @openai/codex
- export OPENAI_API_KEY=your-key

## Quick start
# API
cd api
cp .env.example .env
npm ci
npm run dev
# Web
cd ../web
npm ci
npm run dev

## Tests
cd api && npm test
cd ../web && npm run test

## Codex CLI examples
- codex "Trova i bug nel file src/auth.js e suggerisci le modifiche per la risoluzione"
- codex "Risolvi i bug nel file src/auth.js e crea un file CHANGES_AUTH.md che descriva le modifiche fatte"
- codex "Configura GitHub Actions e crea gli unit tests"
- Multimodale: codex "Implementa questo design come componente React responsive con validazione" @assets/login.png

## MCP (optional)
Configure ~/.codex/config.toml as in the lab instructions to enable filesystem and Brave Search servers.

## AGENTS
- ./AGENTS.md: project rules
- ./feature/AGENTS.md: feature overrides

Open PRs from feature branches and request peer review.