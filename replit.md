# Figma AI No-Code Platform

## Overview

This is a full-stack web application that serves as an AI-powered design-to-code platform. It enables users to generate UI assets with AI, integrate with Figma, and export designs to various no-code platforms (Bubble, FlutterFlow, WeWeb, AppSmith). The platform combines AI image generation capabilities with Figma integration to streamline the design-to-development workflow.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React with TypeScript, using Vite as the build tool
- **Routing**: Wouter for client-side routing (lightweight alternative to React Router)
- **State Management**: TanStack React Query for server state and caching
- **UI Components**: shadcn/ui component library built on Radix UI primitives
- **Styling**: Tailwind CSS with CSS variables for theming (light/dark mode support)
- **Forms**: React Hook Form with Zod validation

The frontend follows a page-based structure with authenticated routes protected by an AuthProvider context. The sidebar navigation pattern (using shadcn's sidebar component) provides access to core features: Dashboard, Projects, Asset Generator, Figma Agent, NoCode Export, Prompts Library, and Design Tokens.

### Backend Architecture
- **Framework**: Express.js with TypeScript
- **API Design**: RESTful endpoints with JSON responses
- **Authentication**: Session-based auth with Bearer tokens stored in localStorage
- **Database ORM**: Drizzle ORM with PostgreSQL
- **AI Integration**: OpenAI API (GPT-5) for asset generation

The server exposes endpoints for:
- Authentication (signup, login, user profile)
- Project CRUD operations
- AI asset generation (proxied to OpenAI)
- Figma frame rendering
- NoCode platform exports (generates ZIP files)
- Design tokens management
- Prompts library

### Data Storage
- **Database**: PostgreSQL with Drizzle ORM
- **Schema Location**: `shared/schema.ts` (shared between frontend and backend)
- **Tables**: users, projects, assets, prompts, figmaFrames, nocodeExports
- **Migrations**: Managed via drizzle-kit (`db:push` command)

### Design System
The application implements a comprehensive design system following the guidelines in `design_guidelines.md`:
- Inter font family via Google Fonts
- 8px spacing grid with Tailwind utilities
- Neutral color palette with CSS variables for theming
- Component patterns inspired by Figma, Linear, and Webflow

## External Dependencies

### Third-Party Services
- **OpenAI API**: Powers AI asset generation (DALL-E for images, GPT for code generation)
- **Figma API**: Integration for reading/writing Figma files and frames
- **PostgreSQL Database**: Primary data storage (requires DATABASE_URL environment variable)

### Required Environment Variables
- `DATABASE_URL`: PostgreSQL connection string
- `OPENAI_API_KEY`: OpenAI API key for AI features (optional, features degrade gracefully)

### Key NPM Packages
- `drizzle-orm` / `drizzle-kit`: Database ORM and migration tooling
- `@tanstack/react-query`: Server state management
- `openai`: OpenAI API client
- `express`: HTTP server framework
- `zod` / `drizzle-zod`: Schema validation
- Radix UI primitives: Accessible component foundations
- `class-variance-authority`: Component variant management

### No-Code Platform Integrations
The export system targets:
- Bubble (visual programming)
- FlutterFlow (Flutter app builder)
- WeWeb (frontend builder)
- AppSmith (internal tool builder)