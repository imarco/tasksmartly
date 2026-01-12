# Project Context

## Purpose

TaskSmartly is an AI-powered task management application that helps users organize, track, and intelligently manage their tasks. The platform leverages modern AI capabilities including RAG (Retrieval-Augmented Generation), conversational AI, and agent workflows to provide smart task recommendations, automated categorization, and intelligent scheduling.

## Tech Stack

### Frontend (apps/web)

- **Runtime**: Bun
- **Framework**: React 18 + Vite 6
- **Language**: TypeScript 5.7 (strict mode)
- **State Management**: Zustand 5 with devtools
- **Styling**: TailwindCSS 3.4 + shadcn/ui (Radix primitives)
- **Forms**: react-hook-form + Zod validation
- **Routing**: React Router DOM 7
- **Data Fetching**: TanStack Query (React Query) 5
- **Error Tracking**: Sentry

### Gateway/BFF (apps/gateway)

- **Runtime**: Bun
- **Framework**: Next.js 15 (App Router)
- **Language**: TypeScript 5.7
- **Auth**: Supabase SSR (@supabase/ssr)
- **Cache/Queue**: Redis (ioredis)
- **Error Tracking**: Sentry

### AI Service (apps/ai-service)

- **Runtime**: Python 3.12+
- **Framework**: FastAPI
- **Validation**: Pydantic 2
- **AI/LLM**: LangChain + LangGraph
- **Vector DB**: Milvus
- **Queue**: Redis
- **Package Manager**: uv

### Infrastructure

- **Monorepo**: Nx with Bun workspaces
- **Database**: PostgreSQL (via Supabase)
- **Auth**: Supabase Auth
- **Vector Store**: Milvus
- **Message Queue**: Redis Streams
- **Containerization**: Podman / Docker Compose
- **Orchestration**: Kubernetes (production)
- **CI/CD**: GitHub Actions

## Project Conventions

### Code Style

#### TypeScript/JavaScript

- Use TypeScript strict mode
- Prefer `const` over `let`, never use `var`
- Use arrow functions for callbacks
- Prefix unused parameters with `_` (e.g., `_event`)
- Use explicit return types for public functions
- Formatter: Prettier with tailwindcss plugin
- Linter: ESLint with typescript-eslint (strictTypeChecked)

#### Python

- Follow PEP 8 with Ruff linting
- Line length: 100 characters
- Double quotes for strings
- Type hints required (mypy strict mode)
- Use async/await for I/O operations

#### Naming Conventions

- **Files**: kebab-case for all files (e.g., `auth-store.ts`, `login-form.tsx`)
- **Components**: PascalCase (e.g., `LoginForm`, `DashboardPage`)
- **Functions/Variables**: camelCase (e.g., `signInWithEmail`, `isLoading`)
- **Constants**: SCREAMING_SNAKE_CASE for true constants
- **Types/Interfaces**: PascalCase with descriptive names (e.g., `AuthState`, `TaskFormData`)
- **Zod Schemas**: camelCase with `Schema` suffix (e.g., `loginSchema`, `taskFormSchema`)

### Architecture Patterns

#### Frontend

- **Component Structure**: Separate pages, components, and features
- **State Management**: Zustand stores in `stores/` directory
- **UI Components**: shadcn/ui components in `components/ui/`
- **Feature Components**: Domain-specific components in `components/{feature}/`
- **Pages**: Route-level components in `pages/`
- **Form Pattern**: react-hook-form with Zod resolver for validation
- **API Calls**: React Query for server state, Zustand for client state

#### Gateway

- **API Routes**: Next.js App Router conventions (`app/api/...`)
- **Auth Routes**: Server-side auth handling at `app/auth/...`
- **Middleware**: Request validation, auth checks, rate limiting
- **BFF Pattern**: Aggregate and transform data for frontend

#### AI Service

- **Layered Architecture**: Routes → Services → Repositories
- **Dependency Injection**: Use FastAPI's Depends()
- **Agent Pattern**: LangGraph for complex workflows
- **RAG Pipeline**: LangChain with Milvus vector store

### Testing Strategy

#### Frontend

- **Unit Tests**: Vitest + React Testing Library
- **E2E Tests**: Playwright
- **Test Files**: Co-located with source (`*.test.ts`, `*.test.tsx`)

#### Gateway

- **Unit Tests**: Vitest
- **Integration Tests**: Test API routes with mock Supabase

#### AI Service

- **Unit Tests**: pytest + pytest-asyncio
- **Coverage**: pytest-cov, aim for 80%+
- **Test Directory**: `tests/` at project root

### Git Workflow

- **Branch Naming**: `feature/`, `fix/`, `refactor/`, `docs/` prefixes
- **Commit Messages**: Conventional commits (feat:, fix:, refactor:, docs:, test:, chore:)
- **PR Process**: Feature branch → PR → Review → Squash merge to main
- **CI Checks**: Lint, typecheck, test must pass before merge

## Domain Context

### Core Entities

- **Task**: The primary entity users create and manage
- **User**: Authenticated user with personal task data
- **Project**: Collection of related tasks (future)
- **Tag**: Labels for categorizing tasks

### Task States

- `pending`: Not yet started
- `in_progress`: Currently being worked on
- `completed`: Finished

### Auth Flow

- Email/Password authentication via Supabase
- OAuth providers: Google, GitHub
- Session management with Supabase SSR
- Protected routes require authentication

## Important Constraints

### Security

- Never commit `.env.local` or secrets
- Validate all user input with Zod schemas
- Sanitize redirect URLs to prevent open redirects
- Use Supabase RLS for data access control

### Performance

- Keep bundle size minimal (code splitting, lazy loading)
- Use React Query for caching API responses
- Optimize images and assets

### Compatibility

- Node.js 20+ required
- Python 3.12+ for AI service
- Modern browsers only (ES2022+)

## External Dependencies

### Supabase

- **URL**: Configured via `SUPABASE_URL` env var
- **Auth**: Email/password, OAuth (Google, GitHub)
- **Database**: PostgreSQL with Row Level Security
- **Realtime**: Subscriptions for live updates (future)

### AI Providers

- **OpenAI**: GPT models for task analysis
- **Anthropic**: Claude for conversational features
- **Vector Store**: Milvus for RAG embeddings

### Monitoring

- **Sentry**: Error tracking and performance monitoring
- **DSN**: Configured via `SENTRY_DSN` env var
