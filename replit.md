# Overview

This is a personal portfolio website for Ben Kvale, built with Next.js 14 and Tailwind CSS. The site features a unique "Retro-Future Video Game UI" aesthetic that blends early 2000s game menu design (inspired by Skate 3, SSX Tricky, Xbox 360 dashboard) with retro-futurism elements and modern web development practices. The visual style combines dark asphalt backgrounds, neon accent colors, subtle noise/grain effects, and retro-tech panel designs to create an immersive, interactive experience that feels like "customizing your character in Skate 3 inside a retro-future control console."

# User Preferences

Preferred communication style: Simple, everyday language.

# System Architecture

## Frontend Framework
- **Next.js 14** with App Router architecture
- Server-side rendering enabled by default for optimal performance
- TypeScript for type safety across components
- React 18 with strict mode enabled

## Styling & Design System
- **Tailwind CSS** for utility-first styling with custom configuration
- Custom color palette defined in `tailwind.config.ts`:
  - `neon-blue` (#2ED8F7), `neon-pink` (#FF4FA7), `neon-green` (#39FF14)
  - `asphalt` (#0E0F14), `asphalt-light` (#1A1C23)
- Custom font families via Google Fonts:
  - Russo One for headings (retro gaming aesthetic)
  - Rajdhani for tech/monospace elements
  - Inter for body text
- Global noise/grain texture effect applied via CSS for retro CRT aesthetic
- Custom scrollbar styling with neon accents

## Component Architecture
- **Modular component structure** under `/components` directory
- Reusable `RetroPanel` UI component for consistent panel styling across sections
- Section-based page structure with anchored navigation:
  - `Hero` - Main menu/landing screen
  - `WorkSection` - Career achievements with stats UI
  - `LabSection` - Interactive avatar builder with state management
  - `ContactSection` - Contact form with retro transmission theme
- Client-side state management using React hooks (useState for LabSection interactivity)

## Routing & Pages
- Single-page application structure with `app/page.tsx` as main entry point
- Anchor-based navigation between sections
- Custom layout wrapper in `app/layout.tsx` handling fonts and global styles

## Development Server Configuration
- Development server runs on port 5000 with host binding to 0.0.0.0
- Production build configured for Next.js optimization

# External Dependencies

## Core Framework Dependencies
- **next** (^14.2.5) - React framework for production
- **react** (^18.3.1) - UI library
- **react-dom** (^18.3.1) - React DOM rendering

## UI & Styling Libraries
- **tailwindcss** (^3.4.1) - Utility-first CSS framework
- **postcss** (^8.4.33) - CSS transformation tool
- **autoprefixer** (^10.4.17) - PostCSS plugin for vendor prefixes
- **lucide-react** (^0.344.0) - Icon library for UI elements
- **clsx** (^2.1.0) - Utility for constructing className strings

## Development Tools
- **typescript** (^5.3.3) - Static type checking
- **eslint** (^8.56.0) - Code linting
- **eslint-config-next** (14.2.5) - Next.js specific ESLint rules
- **@types/node**, **@types/react**, **@types/react-dom** - TypeScript type definitions

## Font Integration
- Google Fonts API integration for:
  - Russo One (display font)
  - Rajdhani (tech/mono font)
  - Inter (body font)

## No Backend/Database
- Static site architecture with no server-side data persistence
- Contact form currently frontend-only (would require external form service integration for functionality)
- No API routes or database connections in current implementation