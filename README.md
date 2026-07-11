# Headless WordPress on Vercel Services

A minimal Turborepo that deploys a Next.js frontend and a Dockerized WordPress backend as one Vercel project.

## Architecture

- `apps/web`: Next.js 16.3 Preview, React 19, Tailwind CSS 4, and shadcn-style Base UI components.
- `apps/wordpress`: WordPress 7 on PHP 8.5/Apache from `Dockerfile.vercel`.
- `vercel.json`: public routing plus a private `WORDPRESS_URL` service binding from Next.js to WordPress.
- `portless`: one stable local HTTPS URL, `https://headless-wordpress.localhost`.

## Local development

Requirements: Node.js 24+, pnpm 10+, Docker Desktop, and Vercel CLI 54.20+.

```bash
pnpm install
pnpm dev
```

The first run may ask portless to trust its local certificate authority. Vercel CLI builds the WordPress container, injects the service binding, and starts both services. Use `pnpm dev:direct` if you explicitly need to bypass portless.

## Deploy

Vercel Services is currently Beta. In the Vercel project settings, set **Framework Preset** to **Services**, then run:

```bash
vercel deploy
vercel deploy --prod
```

Public WordPress routes are intentionally limited to the REST API, admin, login, and static WordPress assets. All other traffic goes to Next.js.

## Persistence

With no database variables, the image uses the official WordPress SQLite feature plugin and seeds a demo post. This makes the project immediately runnable, but Vercel container filesystems are ephemeral: admin edits and uploads can disappear on a cold start and differ across instances.

For real content, attach a MySQL-compatible database and set `WORDPRESS_DB_HOST`, `WORDPRESS_DB_NAME`, `WORDPRESS_DB_USER`, and `WORDPRESS_DB_PASSWORD` on the WordPress service. WordPress automatically switches away from SQLite when `WORDPRESS_DB_HOST` exists. Put media in an object-storage plugin rather than relying on `wp-content/uploads`.
