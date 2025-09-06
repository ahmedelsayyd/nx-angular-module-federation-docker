# Dockerfile for account (Host) Application
FROM node:20-alpine AS builder

WORKDIR /app

# Copy package files
COPY package.json package-lock.json ./
COPY nx.json tsconfig.base.json ./

# Copy shared libraries first
# COPY libs/ ./libs/

# Copy account app
COPY apps/account/ ./apps/account/

# Install dependencies
RUN npm ci --legacy-peer-deps

# Build shared libraries
# RUN npx nx build shared-ui-components --configuration=production
# RUN npx nx build shared-models --configuration=production
# RUN npx nx build shared-services --configuration=production
# RUN npx nx build shared-utils --configuration=production

# Build account application
RUN npx nx build account --configuration=production

# Production stage - serve static files
FROM node:20-alpine

WORKDIR /app

# Install a simple static file server
RUN npm install -g serve

# Copy built application
COPY --from=builder /app/dist/apps/account ./dist

EXPOSE 4202

# Serve the static files with CORS headers
CMD ["serve", "-s", "dist", "-l", "4202", "--cors"]
