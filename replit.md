# replit.md

## Overview

This is a comprehensive SEO management platform built with a full-stack TypeScript architecture. The application provides AI-powered SEO analysis, strategy generation, task management, and learning modules to help users improve their search engine optimization efforts. The platform features a dashboard for monitoring progress, diagnostic tools for SEO assessment, personalized strategy recommendations, implementation tracking, and educational content.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript for type safety and modern React features
- **Routing**: Wouter for lightweight client-side routing without the complexity of React Router
- **UI Framework**: Shadcn/ui components built on top of Radix UI primitives for accessibility and customization
- **Styling**: Tailwind CSS with CSS variables for theming support, including dark mode capabilities
- **State Management**: TanStack Query (React Query) for server state management and caching
- **Build Tool**: Vite for fast development and optimized production builds
- **Charts**: Chart.js for data visualization including radar charts for SEO analysis

### Backend Architecture
- **Runtime**: Node.js with Express.js for the REST API server
- **Language**: TypeScript with ES modules for modern JavaScript features
- **Database ORM**: Drizzle ORM for type-safe database operations with PostgreSQL
- **Database**: PostgreSQL (configured for Neon serverless) for reliable data persistence
- **API Design**: RESTful endpoints following conventional HTTP methods and status codes
- **Data Storage**: In-memory storage implementation with interface for easy database migration

### Project Structure
- **Monorepo Layout**: Shared schema and types between client and server
- **Client Directory**: Contains all frontend React code, components, pages, and assets
- **Server Directory**: Backend API routes, services, and business logic
- **Shared Directory**: Common TypeScript schemas and type definitions

### Data Models
- **Users**: Basic user management with authentication fields
- **SEO Analyses**: Quiz results with scoring and maturity level assessment
- **SEO Strategies**: AI-generated recommendations and action plans
- **User Progress**: Learning module completion tracking
- **SEO Tasks**: Implementation task management with status tracking

### AI Integration
- **OpenAI Integration**: GPT models for generating personalized SEO strategies and content recommendations
- **Strategy Generation**: Context-aware recommendations based on user assessment results
- **Content Planning**: AI-powered keyword research and content strategy suggestions

## External Dependencies

### Database Services
- **Neon Database**: Serverless PostgreSQL hosting for production deployments
- **Drizzle Kit**: Database migration and schema management tools

### AI Services
- **OpenAI API**: GPT models for strategy generation and content recommendations
- **Environment Variables**: Secure API key management for OpenAI integration

### UI and Styling
- **Radix UI**: Accessible component primitives for building the design system
- **Tailwind CSS**: Utility-first CSS framework for responsive design
- **Lucide React**: Icon library for consistent iconography
- **Font Awesome**: Additional icon set for specialized SEO and analytics icons

### Development Tools
- **Vite Plugins**: Runtime error overlay and development tooling
- **TypeScript**: Static type checking across the entire application
- **ESLint/Prettier**: Code formatting and linting (implied by TypeScript setup)

### Charts and Visualization
- **Chart.js**: Canvas-based charts for SEO metrics and radar visualizations
- **React Chart.js 2**: React wrapper for Chart.js integration

### Authentication and Sessions
- **Connect PG Simple**: PostgreSQL session store for user authentication
- **Express Session**: Session management middleware

### Utilities
- **Date-fns**: Date manipulation and formatting utilities
- **Nanoid**: Unique ID generation for database records
- **Class Variance Authority**: Type-safe CSS class composition
- **Zod**: Runtime type validation for API endpoints and forms