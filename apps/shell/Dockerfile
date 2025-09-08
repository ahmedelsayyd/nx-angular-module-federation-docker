# Dockerfile for shell (Host) Application
FROM node:20-alpine AS builder

WORKDIR /app

# Copy package files
COPY package.json package-lock.json ./
COPY nx.json tsconfig.base.json ./

# Copy shared libraries first
COPY libs/ ./libs/

COPY apps/shell/ ./apps/shell/

# Install dependencies
RUN npm ci --legacy-peer-deps

# Build shell app (host)
RUN npx nx build shell --configuration=production

# Production stage - serve static files
FROM node:20-alpine

WORKDIR /app

# Install a simple static file server
RUN npm install -g serve

# Copy built application
COPY --from=builder /app/dist/apps/shell ./dist

EXPOSE 4200

# Serve the static files
CMD ["serve", "-s", "dist", "-l", "4200"]
