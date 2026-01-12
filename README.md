# TaskSmartly

> Your Intelligent Task Assistant - AI-powered task management with smart insights

## 🏗️ Architecture

```
┌─────────────────────────────────────────────────────────────────┐
│                         TASKSMARTLY                              │
├─────────────────────────────────────────────────────────────────┤
│  Frontend (apps/web)                                             │
│  React + Vite + Zustand + TailwindCSS + shadcn/ui               │
├─────────────────────────────────────────────────────────────────┤
│  Gateway/BFF (apps/gateway)                                      │
│  Next.js 15 + Supabase Auth + Redis                             │
├─────────────────────────────────────────────────────────────────┤
│  AI Service (apps/ai-service)                                    │
│  FastAPI + LangChain + LangGraph + Milvus                       │
├─────────────────────────────────────────────────────────────────┤
│  Infrastructure                                                  │
│  PostgreSQL + Redis Streams + Milvus + Supabase                 │
└─────────────────────────────────────────────────────────────────┘
```

## 📁 Project Structure

```
tasksmartly/
├── apps/
│   ├── web/              # React + Vite frontend
│   ├── gateway/          # Next.js API gateway/BFF
│   └── ai-service/       # FastAPI AI backend
├── packages/
│   ├── shared/           # Shared types and utilities
│   ├── ui/               # Shared UI components
│   └── config/           # Shared configurations
├── infra/
│   ├── compose/          # Podman/Docker Compose files
│   ├── docker/           # Dockerfiles
│   └── k8s/              # Kubernetes manifests
└── .github/workflows/    # CI/CD pipelines
```

## 🚀 Quick Start

### Prerequisites

- [Bun](https://bun.sh/) >= 1.1
- [Python](https://www.python.org/) >= 3.12
- [uv](https://github.com/astral-sh/uv) (Python package manager)
- [Podman](https://podman.io/) or Docker
- [Nx](https://nx.dev/) (installed automatically)

### 1. Clone and Install

```bash
# Clone the repository
git clone https://github.com/your-org/tasksmartly.git
cd tasksmartly

# Install JavaScript dependencies
bun install

# Install Python dependencies
cd apps/ai-service && uv sync && cd ../..
```

### 2. Set Up Environment

```bash
# Copy environment template
cp .env.example .env.local

# Edit .env.local with your credentials
# - SUPABASE_URL, SUPABASE_ANON_KEY
# - OPENAI_API_KEY or ANTHROPIC_API_KEY
# - SENTRY_DSN (optional)
```

### 3. Start Infrastructure

```bash
# Start databases (PostgreSQL, Redis, Milvus)
cd infra/compose
podman-compose up -d

# Check services are healthy
podman-compose ps
```

### 4. Start Development Servers

```bash
# Start all services
bun run dev

# Or start individually
bun run dev:web      # Frontend on http://localhost:3000
bun run dev:gateway  # Gateway on http://localhost:3001
nx dev @tasksmartly/ai-service  # AI service on http://localhost:8000
```

## 📜 Available Scripts

| Command | Description |
|---------|-------------|
| `bun run dev` | Start all services in development mode |
| `bun run build` | Build all services |
| `bun run test` | Run all tests |
| `bun run lint` | Lint all code |
| `bun run typecheck` | Type check all TypeScript |
| `bun run format` | Format code with Prettier |
| `nx graph` | Visualize project dependencies |
| `nx affected -t test` | Run tests only for affected projects |

## 🧪 Testing

```bash
# Run all tests
bun run test

# Run E2E tests
bun run test:e2e

# Run Python tests
cd apps/ai-service && uv run pytest
```

## 🐳 Container Development

```bash
# Build and run with Docker/Podman
cd infra/compose
podman-compose -f compose.yaml -f compose.dev.yaml up --build

# View logs
podman-compose logs -f web gateway ai-service
```

## ☸️ Kubernetes Deployment

```bash
# Apply manifests
kubectl apply -k infra/k8s/

# Check deployment status
kubectl get pods -n tasksmartly

# View logs
kubectl logs -f deployment/ai-service -n tasksmartly
```

## 🔧 Configuration

### Environment Variables

| Variable | Description | Required |
|----------|-------------|----------|
| `SUPABASE_URL` | Supabase project URL | Yes |
| `SUPABASE_ANON_KEY` | Supabase anonymous key | Yes |
| `OPENAI_API_KEY` | OpenAI API key | Yes* |
| `ANTHROPIC_API_KEY` | Anthropic API key | Yes* |
| `REDIS_URL` | Redis connection URL | Yes |
| `SENTRY_DSN` | Sentry error tracking | No |

*At least one LLM provider key required

## 📚 Tech Stack

### Frontend
- **React 18** - UI library
- **Vite** - Build tool
- **Zustand** - State management
- **TailwindCSS** - Styling
- **shadcn/ui** - UI components
- **React Query** - Data fetching
- **React Router** - Routing

### Gateway/BFF
- **Next.js 15** - React framework
- **Supabase** - Auth & Database
- **Redis** - Caching & Message Queue

### AI Service
- **FastAPI** - Python web framework
- **LangChain** - LLM orchestration
- **LangGraph** - Agent workflows
- **Milvus** - Vector database (RAG)

### Infrastructure
- **Nx** - Monorepo management
- **Podman** - Containerization
- **Kubernetes** - Orchestration
- **GitHub Actions** - CI/CD

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Run tests and linting
5. Submit a pull request

## 📄 License

MIT License - see [LICENSE](LICENSE) for details
