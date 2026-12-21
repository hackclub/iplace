FROM dhi.io/bun:1-dev AS build
WORKDIR /app
COPY package.json bun.lock ./
RUN bun install --frozen-lockfile
COPY . .
RUN bun run db:generate
RUN bun run build
RUN rm -rf node_modules && bun install --production --frozen-lockfile

# hardened runtime: no shell or package manager, runs as nonroot (65532)
FROM dhi.io/bun:1 AS runtime
WORKDIR /app
COPY --from=build --chown=65532:65532 /app/node_modules ./node_modules
COPY --from=build --chown=65532:65532 /app/dist ./dist
COPY --from=build --chown=65532:65532 /app/prisma ./prisma
COPY --from=build --chown=65532:65532 /app/prisma.config.ts /app/start.ts ./

ENV NODE_ENV=production
ENV HOST=0.0.0.0
ENV PORT=4321
EXPOSE 4321
USER 65532
CMD ["bun", "start.ts"]
