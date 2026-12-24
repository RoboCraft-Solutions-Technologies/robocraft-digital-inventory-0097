# RoboCraft Digital Inventory

Initial V1 monorepo for the robotics commerce platform. It contains a Next.js storefront (`apps/storefront`), a separate admin experience (`apps/admin`), an Express API (`apps/api`), shared availability contracts, and a Prisma/PostgreSQL schema (`packages/database`).

## Requirements

- Node.js 20.9 or later
- pnpm 9
- PostgreSQL / Neon for API data

## Start locally

```sh
pnpm install
cp .env.example .env
# Set DATABASE_URL in .env
pnpm db:generate
pnpm --filter @robocraft/database db:migrate
pnpm dev
```

The apps use these local URLs:

- Storefront: http://localhost:3000
- Admin: http://localhost:3001
- API: http://localhost:4000 (health at `/health`)

The first storefront and admin screens use presentation sample data. The public API reads published catalogue and variant availability from PostgreSQL. Admin authentication and write workflows, checkout/reservations, payment webhooks, image upload, and order management are not implemented yet. Do not use this starter for live stock or payment operations.

## Workspaces

- `apps/storefront`: public product discovery
- `apps/admin`: separate inventory workspace UI
- `apps/api`: Express 5 modular monolith entry point
- `packages/contracts`: shared safe availability response and policy
- `packages/database`: Prisma models for products, variants, inventory, movements, and reservations

Inventory policy in the starter follows the spec: available = on-hand minus reserved, with a default low-stock threshold of five. Public availability hides exact counts when more than five units are available.
