FROM oven/bun:1.5.0 AS builder
WORKDIR /app
COPY package.json bun.lock ./
RUN bun install --frozen-lockfile
COPY . .
RUN bun run build

FROM oven/bun:1.5.0-slim
WORKDIR /app
ENV NODE_ENV=production PORT=3000
COPY --from=builder --chown=bun:bun /app/.output ./.output
USER 1000:1000
EXPOSE 3000
# --no-install: a missing package should fail, not download at runtime
CMD ["bun", "--no-install", "run", ".output/server/index.mjs"]
