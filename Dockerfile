FROM oven/bun:1.3-alpine

WORKDIR /app

COPY package.json bun.lockb ./
RUN bun install --production

COPY src ./src

ENV NODE_ENV=production
ENV PORT=3000

EXPOSE 3000

CMD ["bun", "run", "src/server.ts"]
