# DevOps Portfolio

Full-stack portfolio: **Next.js 15 (App Router) · TypeScript · Tailwind · Framer Motion · Prisma · PostgreSQL · Docker**.

## Run with Docker (recommended)
```bash
docker compose up --build      # http://localhost:3000
```

## Run locally
```bash
cp .env.example .env           # start Postgres first (docker compose up db)
npm install
npm run db:push && npm run db:seed
npm run dev
```

## Customise
- Name, role, links: `src/lib/site.ts`
- Seed data: `prisma/seed.ts`
- Add data live (token from `ADMIN_TOKEN`):
```bash
curl -X POST localhost:3000/api/projects -H "x-admin-token: change-me" \
  -H "Content-Type: application/json" \
  -d '{"title":"My project","summary":"...","tags":["AWS"]}'
```

## Structure
```
prisma/            schema + seed
src/app/           pages + API route (/api/projects|skills|certifications)
src/components/    interactive UI (ProjectGrid, SkillBars)
src/lib/           db client, site config
```

## Next steps (your DevOps roadmap)
1. Push to GitHub. 2. GitHub Actions: lint, build, push image to ECR.
3. Kubernetes manifests (Deployment, Service, Ingress, Secret). 4. Deploy to EKS with RDS Postgres.
