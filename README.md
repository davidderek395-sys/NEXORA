# Nexora

Nexora is an open-source asset intelligence platform built to help organisations register, track, monitor, and manage physical and digital assets across teams, locations, and regions.

The platform provides a centralised system for asset lifecycle management, giving businesses complete visibility and accountability without relying on fragmented spreadsheets or rigid legacy software. Nexora is flexible enough to adapt to any organisational structure.

---

## Motivation

As organisations grow, asset tracking becomes inconsistent. Equipment moves between departments, licences are shared across teams, and assets are duplicated or lost due to poor visibility.

Common challenges include:

- No single source of truth for asset ownership
- Limited tracking across branches or regions
- Manual updates and inconsistent records
- Difficulty auditing asset usage and history

Nexora addresses these issues with a structured, auditable system that tracks assets from registration through retirement.

---

## What Nexora Provides

Nexora enables organisations to:

- Register physical and digital assets
- Assign assets to departments, users, or locations
- Track asset status, condition, and movement
- Maintain asset history and lifecycle events
- Generate reports for audits and decision-making

The system scales from small teams to multi-branch global organisations.

---

## Key Capabilities

- Asset registration and categorisation
- Department and location-based ownership
- Asset lifecycle tracking (active, assigned, retired)
- History and change logs
- Search and filtering across asset records
- Role-based access control
- On-chain tokenisation via Stellar/Soroban

---

## System Design

Nexora follows a modular architecture:

- A backend API manages asset records and business logic
- A web interface provides dashboards and management tools
- A relational database ensures consistency and traceability
- Soroban smart contracts power on-chain asset tokenisation

---

See [docs/onchain-integration.md](docs/onchain-integration.md) for how the backend and frontend relate to the Soroban contracts.

## Technology Stack

### Frontend

- Next.js 15
- TypeScript
- Tailwind CSS v4
- TanStack Query
- Zustand
- React Hook Form + Zod

### Backend

- NestJS
- PostgreSQL
- TypeORM
- Redis (queue & cache)

### Contracts

- Stellar / Soroban (Rust)

---

## Installation

### Prerequisites

- Node.js v18 or newer
- PostgreSQL v14 or newer
- Redis v7 or newer
- npm or yarn
- Git

---

### Clone the Repository

```bash
git clone https://github.com/your-org/nexora.git
cd nexora
```

---

### Backend Setup

```bash
cd backend
npm install
```

Create a `.env` file (copy from `.env.example`):

```env
DB_HOST=localhost
DB_PORT=5432
DB_USERNAME=postgres
DB_PASSWORD=postgres
DB_DATABASE=nexora
JWT_SECRET=your-jwt-secret-at-least-32-chars
JWT_REFRESH_SECRET=your-refresh-secret-at-least-32-chars
```

Run database migrations:

```bash
npm run migration:run
```

Start the backend server:

```bash
npm run start:dev
```

The backend will be available at `http://localhost:6003`. Swagger docs at `http://localhost:6003/api/docs`.

---

### Frontend Setup

```bash
cd frontend
cp .env.example .env.local   # optional: defaults work for local development
npm install
npm run dev
```

The frontend will be available at `http://localhost:3000`.

#### Frontend environment variables

| Variable | Default | Description |
| --- | --- | --- |
| `NEXT_PUBLIC_API_URL` | `http://localhost:6003/api` | Backend REST API base URL |
| `NEXT_PUBLIC_WS_URL` | derived from `NEXT_PUBLIC_API_URL` | Socket.IO endpoint |
| `NEXT_PUBLIC_STELLAR_NETWORK` | `testnet` | Freighter wallet network (`testnet` or `mainnet`) |

---

## Quickstart with Docker

```bash
git clone <repo-url>
cd nexora
docker compose up
```

| Service    | Description                             | Port |
| ---------- | --------------------------------------- | ---- |
| `postgres` | Postgres 16, data persisted in a volume | 5432 |
| `redis`    | Redis 7, data persisted in a volume     | 6379 |
| `backend`  | NestJS API in watch mode                | 3000 |
| `frontend` | Next.js frontend                        | 3001 |

Override defaults by creating a `.env` at the repo root:

```bash
DB_USERNAME=postgres
DB_PASSWORD=postgrespassword
DB_NAME=nexora_dev
JWT_SECRET=dev-secret-key
```

Stop and reset:

```bash
docker compose down          # stop containers, keep data
docker compose down -v       # stop containers and wipe volumes
```

Build the production backend image:

```bash
docker build --target production -t nexora-backend ./backend
```

---

## Usage

1. Create an account or sign in
2. Set up departments, locations, and asset categories
3. Register assets with relevant details
4. Assign assets to users or departments
5. Track asset status and history over time

---

## Development

### Running Tests

```bash
# Backend
cd backend && npm run test

# Frontend
cd frontend && npm test

# Frontend E2E
cd frontend && npm run test:e2e
```

### Linting

```bash
npm run lint
```

---

## Contributing

Contributions are welcome. See [CONTRIBUTING.md](CONTRIBUTING.md) for the CI pipeline setup and branch protection configuration.

1. Fork the repository
2. Create a feature branch
3. Submit a pull request with a clear description of your changes
