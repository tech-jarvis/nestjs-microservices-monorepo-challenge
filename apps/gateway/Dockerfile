# Use latest Node 22 LTS Alpine
FROM node:22-alpine

# Set working directory
WORKDIR /usr/src/app

# Copy root package files
COPY package*.json ./
COPY tsconfig*.json ./

# Copy gateway-specific package files
COPY apps/gateway/package*.json ./apps/gateway/

# Install dependencies
RUN npm install

# Copy source code
COPY . .

# Build the gateway
RUN npm run build

# Expose gateway HTTP port (example)
EXPOSE 3000

# Start gateway app
CMD ["npm", "run", "start:prod", "--workspace", "gateway"]
