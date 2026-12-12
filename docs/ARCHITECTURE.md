# Architecture

```text
Browser (Next.js :3000)
        |
        v
Express REST API (:4000) ---- FastAPI recommendations (:8000)
        |
        v
PostgreSQL (:5432) ---- Redis (:6379)
```

PostgreSQL is the authoritative store. Express owns authentication, catalog, orders and checkout. FastAPI currently provides deterministic recommendations and is designed as a separate bounded service. Redis is provisioned but queue/cache workflows are not yet wired.
