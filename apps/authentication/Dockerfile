FROM node:22-alpine

WORKDIR /usr/src/app

COPY package*.json ./
COPY tsconfig*.json ./
COPY apps/authentication/package*.json ./apps/authentication/

RUN npm install

COPY . .

RUN npm run build

# Authentication microservice TCP port (example)
EXPOSE 4001

CMD ["npm", "run", "start:prod", "--workspace", "authentication"]
