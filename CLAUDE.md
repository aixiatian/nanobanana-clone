# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

This is "Nano Banana" - an AI image editor landing page built with Next.js 16, React 19, and TypeScript. The project uses modern React patterns with shadcn/ui components and Tailwind CSS for styling.

## Development Commands

- `pnpm dev` - Start development server
- `pnpm build` - Build for production
- `pnpm start` - Start production server
- `pnpm lint` - Run ESLint

## Architecture

### Tech Stack
- **Framework**: Next.js 16 with App Router
- **UI**: React 19 with TypeScript
- **Styling**: Tailwind CSS v4 with CSS custom properties
- **Components**: shadcn/ui (Radix UI primitives)
- **Icons**: Lucide React
- **Forms**: React Hook Form with Zod validation
- **Analytics**: Vercel Analytics

### Project Structure

```
app/
  layout.tsx    # Root layout with fonts and analytics
  page.tsx      # Landing page with component composition
  globals.css   # Tailwind imports and CSS custom properties

components/
  ui/           # shadcn/ui components (Radix UI primitives)
  editor.tsx    # Main image editor interface
  hero.tsx      # Landing page hero section
  features.tsx  # Features showcase
  examples.tsx  # Example gallery
  testimonials.tsx
  faq.tsx
  header.tsx
  footer.tsx
  image-upload.tsx
  theme-provider.tsx

hooks/
  use-mobile.ts # Mobile detection hook
  use-toast.ts  # Toast notifications

lib/
  utils.ts      # Utility functions (cn for class merging)
```

### Key Patterns

- **Component Architecture**: Single-page app with section-based components
- **Styling**: Uses Tailwind with custom CSS properties for theming
- **Import Aliases**: `@/*` maps to root directory (configured in tsconfig.json)
- **UI Components**: All UI components from shadcn/ui in `components/ui/`
- **State Management**: Local React state (no external state library)

### shadcn/ui Configuration

The project uses shadcn/ui with:
- Style: "new-york"
- RSC: Enabled
- Base color: neutral
- CSS variables: Enabled
- Icon library: Lucide

### Styling System

- Tailwind CSS v4 with modern CSS features
- CSS custom properties for consistent theming
- Dark mode support via CSS custom variants
- Component-based styling with utility classes

### Development Notes

- TypeScript strict mode enabled
- Build errors ignored in Next.js config (development setup)
- Image optimization disabled (likely for static export)
- Uses Geist font family
- Path alias `@/*` for clean imports