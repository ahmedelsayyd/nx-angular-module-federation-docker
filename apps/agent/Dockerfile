# Dockerfile for agent (Host) Application
FROM node:20-alpine AS builder

WORKDIR /app

# Copy package files
COPY package.json package-lock.json ./
COPY nx.json tsconfig.base.json ./

# Copy shared libraries first
# COPY libs/ ./libs/

# Copy agent app
COPY apps/agent/ ./apps/agent/

# Install dependencies
RUN npm ci --legacy-peer-deps

# Build shared libraries
# RUN npx nx build shared-ui-components --configuration=production
# RUN npx nx build shared-models --configuration=production
# RUN npx nx build shared-services --configuration=production
# RUN npx nx build shared-utils --configuration=production

# Build agent application
RUN npx nx build agent --configuration=production

# Production stage - serve static files
FROM node:20-alpine

WORKDIR /app

# Install a simple static file server
RUN npm install -g serve

# Copy built application
COPY --from=builder /app/dist/apps/agent ./dist

EXPOSE 4201

# Serve the static files with CORS headers
CMD ["serve", "-s", "dist", "-l", "4201", "--cors"]
