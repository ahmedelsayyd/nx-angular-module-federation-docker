# Dockerfile for shell (Host) Application
FROM node:20-alpine AS base

WORKDIR /app

# Copy package files
COPY package.json package-lock.json ./
COPY nx.json tsconfig.base.json ./

# Install dependencies
RUN npm ci --legacy-peer-deps

# Build agent app
FROM base AS agent-builder
COPY apps/agent/ ./apps/agent/
RUN npx nx build agent --configuration=production

# Build account app
FROM base AS account-builder
COPY apps/account/ ./apps/account/
RUN npx nx build account --configuration=production

# Build shell app
FROM base AS shell-builder
COPY apps/shell/ ./apps/shell/
COPY apps/agent/ ./apps/agent/
COPY apps/account/ ./apps/account/
RUN npx nx build shell --configuration=production

# Production stage - serve static files
FROM node:20-alpine

WORKDIR /app

# Install a simple static file server
RUN npm install -g serve

# Copy built application
COPY --from=shell-builder /app/dist/apps/shell ./dist

EXPOSE 4200

# Serve the static files
CMD ["serve", "-s", "dist", "-l", "4200"]
