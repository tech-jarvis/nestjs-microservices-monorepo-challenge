FROM node:22-alpine AS builder
WORKDIR /usr/src/app

COPY package*.json ./
COPY tsconfig*.json ./
COPY nest-cli.json ./
COPY apps/gateway/package*.json ./apps/gateway/
COPY config ./config
COPY common ./common
COPY core ./core
COPY apps ./apps

RUN npm install
RUN npm run build:gateway

FROM node:22-alpine AS runner
WORKDIR /usr/src/app

COPY package*.json ./
COPY --from=builder /usr/src/app/node_modules ./node_modules
COPY --from=builder /usr/src/app/dist ./dist

ENV NODE_ENV=production
EXPOSE 3000

CMD ["node", "dist/apps/gateway/main.js"]
