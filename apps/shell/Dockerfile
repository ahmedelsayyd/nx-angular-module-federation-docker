# Dockerfile for shell (Host) Application
FROM node:20-alpine AS base

WORKDIR /app

# Copy package files
COPY package.json package-lock.json ./
COPY nx.json tsconfig.base.json ./

# Install dependencies
RUN npm ci --legacy-peer-deps

# Copy shared libraries first
COPY libs/ ./libs/

# Build shell app (host)
FROM base AS shell-builder
COPY apps/shell/ ./apps/shell/
RUN npx nx build shell --configuration=production --verbose

# Production stage - serve with Nginx
FROM nginx:alpine

# Copy custom nginx configuration
COPY apps/shell/nginx.conf /etc/nginx/nginx.conf

# Copy built application
COPY --from=shell-builder /app/dist/apps/shell /usr/share/nginx/html

# Create log directory
RUN mkdir -p /var/log/nginx

EXPOSE 80

# Start nginx
CMD ["nginx", "-g", "daemon off;"]
