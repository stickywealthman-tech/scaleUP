# ScaleUp HQ - Project Management Platform

## Overview

ScaleUp HQ is a modern project management platform inspired by Basecamp, designed to simplify project organization, task management, team collaboration, and file sharing. The application features a clean, sky-blue branded interface with playful cloud animations and smooth transitions, creating an approachable yet professional atmosphere.

The platform enables teams to manage multiple projects, track tasks across different statuses (To Do, In Progress, Done), communicate through a real-time chatroom, share files, and view team member information—all within a unified workspace.

## Recent Changes (October 16, 2025)

- **Data Persistence Upgrade**: Migrated from in-memory storage to Replit Database (@replit/database) for persistent data storage
- **Empty State Start**: Removed all seed/hardcoded data - application now starts with completely empty state (no projects, tasks, messages, or team members)
- **Chatroom Enhancements**: Updated chatroom to distinguish current user messages (blue bubbles) from other users (white bubbles)
- **Team Management**: Added "Add Team Member" functionality with modal dialog for email, name, and role input
- **Toast Notifications**: Integrated Sonner library for user feedback notifications on create/update/delete operations
- **3-Column Task Board**: Tasks organized in To Do, In Progress, and Done columns with status indicators

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**Framework & Build System:**
- React 18 with TypeScript for type-safe component development
- Vite as the build tool and development server with HMR (Hot Module Replacement)
- Wouter for lightweight client-side routing
- Path aliases configured for clean imports (`@/`, `@shared/`, `@assets/`)

**State Management:**
- TanStack Query (React Query) for server state management, data fetching, and caching
- Custom query client with aggressive caching (`staleTime: Infinity`) to minimize unnecessary refetches
- React hooks for local component state

**UI Component System:**
- shadcn/ui component library with Radix UI primitives
- Tailwind CSS for utility-first styling with custom design tokens
- Custom theme system supporting both light and dark modes via CSS variables
- Typography: Inter for body text, Poppins for headings
- Design tokens: Sky-blue primary color (#00BFFF), 8px spacing grid, consistent 8px border radius

**Key Design Decisions:**
- Component-based architecture with clear separation between layout, sections, and UI primitives
- Responsive sidebar layout using shadcn/ui's SidebarProvider with mobile sheet overlay
- Animation system using Tailwind animations for fade-ins, cloud floating effects, and elevation transitions
- Form validation using React Hook Form with Zod resolvers

### Backend Architecture

**Server Framework:**
- Express.js server with TypeScript for API routes
- RESTful API design pattern for CRUD operations
- Middleware for JSON parsing, URL encoding, and request/response logging
- Custom error handling middleware for consistent error responses

**API Structure:**
- `/api/projects` - Project CRUD operations (GET all, POST create, PATCH update, DELETE)
- `/api/tasks` - Task management endpoints
- `/api/messages` - Chatroom message operations
- `/api/files` - File upload and management
- `/api/team` - Team member information

**Data Layer:**
- Drizzle ORM for type-safe database queries and schema management
- PostgreSQL dialect with Neon serverless driver for database connectivity
- Schema-first approach with Zod validation schemas generated from Drizzle schemas
- UUID-based primary keys with server-side generation using `gen_random_uuid()`

**Storage Strategy:**
- Abstract `IStorage` interface defining data access methods
- Replit Database implementation (`ReplitDBStorage`) using @replit/database for persistent key-value storage
- Data organized by collection prefixes (projects, tasks, messages, team_members, files)
- Robust dual-format response handling: supports both { ok, value } wrapped responses and raw array responses from Replit DB
- All storage methods return Promises for consistent async handling

**Session Management:**
- Built for session-based authentication (connect-pg-simple for PostgreSQL sessions)
- Credentials included in fetch requests for cookie-based session tracking

### Database Schema

**Core Tables:**
- `users` - Authentication (id, username, password)
- `projects` - Project tracking (id, name, description, progress, dueDate, color, createdAt)
- `tasks` - Task management (id, projectId, title, description, status, assignedTo, priority, createdAt)
- `messages` - Team chat (id, userId, userName, content, timestamp)
- `files` - File metadata (id, name, size, type, uploadedBy, uploadedAt, url)
- `team_members` - Team roster (id, name, role, email, status, avatarUrl, joinedAt)

**Schema Validation:**
- Drizzle-Zod integration for automatic schema-to-validator conversion
- Type-safe insert and select operations through generated TypeScript types
- Shared schema definitions between client and server via `@shared/schema`

### Development Environment

**Environment Configuration:**
- NODE_ENV-based configuration (development/production)
- DATABASE_URL required environment variable for PostgreSQL connection
- Vite proxy setup for API requests during development
- Separate build outputs: client to `dist/public`, server to `dist`

**Development Tools:**
- Replit-specific plugins for runtime error overlay and dev banner
- TypeScript strict mode with ESNext module resolution
- Hot reload for both client and server code
- Incremental TypeScript compilation for faster builds

## External Dependencies

### Core Libraries
- **@replit/database** - Replit's built-in key-value database for persistent storage
- **@neondatabase/serverless** - Serverless PostgreSQL driver (available for future use)
- **drizzle-orm** - TypeScript ORM with PostgreSQL support
- **drizzle-kit** - Schema migration and management tools
- **express** - Web server framework
- **react** & **react-dom** - UI library
- **@tanstack/react-query** - Server state management
- **sonner** - Toast notification library for user feedback

### UI & Styling
- **@radix-ui/** components - Accessible UI primitives (20+ components including dialog, dropdown, select, etc.)
- **tailwindcss** - Utility-first CSS framework
- **class-variance-authority** - Component variant management
- **lucide-react** - Icon library

### Form & Validation
- **react-hook-form** - Form state management
- **@hookform/resolvers** - Validation resolver integration
- **zod** - Schema validation
- **drizzle-zod** - Drizzle-to-Zod schema conversion

### Routing & Navigation
- **wouter** - Lightweight client-side router (~1.5KB)

### Utilities
- **date-fns** - Date manipulation and formatting
- **nanoid** - Unique ID generation
- **clsx** & **tailwind-merge** - Conditional className utilities

### Build Tools
- **vite** - Frontend build tool and dev server
- **@vitejs/plugin-react** - React support for Vite
- **esbuild** - Server bundler for production
- **typescript** - Type system
- **autoprefixer** - CSS vendor prefixing

### Database & Sessions
- **connect-pg-simple** - PostgreSQL session store for Express
- **pg** - PostgreSQL client (peer dependency)

### Development Dependencies
- **tsx** - TypeScript execution for Node.js
- **@replit/** plugins - Replit-specific development tools