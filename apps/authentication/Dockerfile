FROM node:22-alpine AS builder
WORKDIR /usr/src/app

COPY package*.json ./
COPY tsconfig*.json ./
COPY nest-cli.json ./
COPY apps/authentication/package*.json ./apps/authentication/
COPY config ./config
COPY common ./common
COPY core ./core
COPY apps ./apps

RUN npm install
RUN npm run build:authentication

FROM node:22-alpine AS runner
WORKDIR /usr/src/app

COPY package*.json ./
COPY --from=builder /usr/src/app/node_modules ./node_modules
COPY --from=builder /usr/src/app/dist ./dist

ENV NODE_ENV=production
# Authentication microservice TCP port
EXPOSE 4001

CMD ["node", "dist/apps/authentication/main.js"]
