# ========== base ==========
FROM node:22-alpine AS base
RUN corepack enable && corepack prepare pnpm@latest --activate
WORKDIR /app

# ========== deps ==========
FROM base AS deps
COPY pnpm-lock.yaml pnpm-workspace.yaml package.json ./
COPY packages/shared/package.json packages/shared/
COPY packages/frontend/package.json packages/frontend/
RUN pnpm install --frozen-lockfile

# ========== dev ==========
FROM deps AS dev
COPY packages/shared/ packages/shared/
COPY packages/frontend/ packages/frontend/
WORKDIR /app/packages/frontend
CMD ["pnpm", "dev"]

# ========== builder ==========
FROM deps AS builder
COPY packages/shared/ packages/shared/
COPY packages/frontend/ packages/frontend/
RUN pnpm --filter @artemis/shared build && pnpm --filter @artemis/frontend build

# ========== runner (production) ==========
FROM node:22-alpine AS runner
WORKDIR /app
ENV NODE_ENV=production
RUN addgroup --system --gid 1001 nodejs && adduser --system --uid 1001 nextjs

COPY --from=builder /app/packages/frontend/public ./public
COPY --from=builder --chown=nextjs:nodejs /app/packages/frontend/.next/standalone ./
COPY --from=builder --chown=nextjs:nodejs /app/packages/frontend/.next/static ./.next/static

USER nextjs
EXPOSE 3000
ENV HOSTNAME="0.0.0.0"
CMD ["node", "server.js"]
