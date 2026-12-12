# MarketSphere

A multi-vendor commerce starter built with Next.js, TypeScript, Express, Prisma, PostgreSQL, Redis and FastAPI.

## Run locally with Docker

```bash
npm run dev
```

The command starts the complete Docker Compose stack. Open:
- Storefront: http://localhost:3001
- API health: http://localhost:4001/health
- FastAPI docs: http://localhost:8001/docs

Stop services with `npm run stop`. This preserves the PostgreSQL volume. Do not use `docker compose down -v` unless you intentionally want to delete the local database.

## Development demo accounts

| Role | Email | Password |
|---|---|---|
| Admin | admin@marketsphere.local | Admin@12345 |
| Seller | seller@marketsphere.local | Seller@12345 |
| Warehouse | warehouse@marketsphere.local | Warehouse@12345 |
| Support | support@marketsphere.local | Support@12345 |
| Customer | customer@marketsphere.local | Customer@12345 |

Public sign-up creates customer accounts only. Staff roles are provisioned by an administrator/seed process; users cannot self-assign privileged roles.

## Developer

**Ankit Kumar** — Full Stack Developer, B.Tech Computer Science & Engineering (2026)
- GitHub: https://github.com/Annukit7
- LinkedIn: https://www.linkedin.com/in/ankit-kumar-649815269

## Important scope note

This is an educational sandbox starter. Checkout uses a sandbox reference, not a real payment gateway. Role dashboards provide separate navigation and starter operational views; some workflow modules (seller settlements, warehouse scanning, support ticket lifecycle, returns/refunds, production-grade analytics, email, shipping integrations, automated tests and CI/CD) still require implementation. Demo figures shown in role dashboards are illustrative; the analytics page uses database-backed counts and revenue for admin accounts. Change demo credentials and JWT secrets before deployment.
