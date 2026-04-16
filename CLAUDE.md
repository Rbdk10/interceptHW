# interceptHW

## Overview
interceptHW is a web application built with a modern React stack.

## Tech Stack
- **Framework:** React 19 (via Vite)
- **Styling:** Tailwind CSS v4
- **Routing:** React Router v7
- **Backend:** Supabase (auth, database, storage)
- **Build Tool:** Vite

## Project Structure
```
src/
  components/   # Reusable UI components
  pages/        # Route-level page components
  layouts/      # Layout wrappers (RootLayout, etc.)
  lib/          # Utilities and service clients (e.g. supabase.js)
```

## Development
```bash
npm run dev      # Start dev server
npm run build    # Production build
npm run preview  # Preview production build
```

## Environment Variables
Copy `.env.example` to `.env` and fill in your Supabase credentials:
- `VITE_SUPABASE_URL`
- `VITE_SUPABASE_ANON_KEY`
