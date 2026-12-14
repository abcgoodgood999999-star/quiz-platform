# Quiz Platform

A Cantonese-first personality quiz platform built with **Vite, React, TypeScript, and Supabase**. The interface is designed mobile-first for sharing quizzes with friends; no account is required to play.

## Tech stack

- Vite + React + TypeScript
- Supabase (PostgreSQL, optional shared data)
- Vitest for unit tests
- GitHub Pages + GitHub Actions for deployment

## Getting started

```bash
npm install
cp .env.example .env.local
npm run dev
```

The app can be developed without Supabase credentials. Features that require shared storage will remain unavailable until the public project URL and publishable/anon key are configured.

## Environment variables

Set these in your local `.env.local` file:

- `VITE_SUPABASE_URL`
- `VITE_SUPABASE_ANON_KEY`

Only a Supabase publishable/anon key belongs in browser code. **Never put a database password or service-role key in this repository.**

## Scripts

- `npm run dev` — start the local development server
- `npm run build` — type-check and build for production
- `npm run preview` — preview the production build
- `npm test` — run unit tests

## Project status

This repository is being rebuilt in small, reviewable stages from the supplied legacy `quiz-platform.html` and the handoff specification. The original Cantonese quiz copy is the source of truth; new copy will not be presented as original content.

## Planned structure

```
src/
  components/
  data/quizzes/
  lib/
  styles/
  App.tsx
  main.tsx
  types.ts
supabase/
  schema.sql
tests/
.github/workflows/
```

## Deployment

The GitHub Actions workflow builds the Vite app and publishes `dist/` to GitHub Pages when changes are pushed to `main`. Enable GitHub Pages in repository settings and select **GitHub Actions** as the source.

## Important limitations to address before launch

- Public browser keys are not secrets; database authorization must be enforced with Supabase Row Level Security.
- Password-protected deletion and private-quiz access must be verified server-side before public launch. Client-side hashing alone is not a secure authorization boundary.
- Voting is browser/device scoped, not identity scoped.
- Supabase free projects may pause after inactivity; shared features can be temporarily unavailable.
- Third-party character artwork may require replacement or licensing review before public portfolio use.
