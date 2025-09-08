# Dockerfile for account (Host) Application
FROM node:20-alpine AS builder

WORKDIR /app

# Copy package files
COPY package.json package-lock.json ./
COPY nx.json tsconfig.base.json ./

# Copy shared libraries first
COPY libs/ ./libs/

# Copy account app
COPY apps/account/ ./apps/account/

# Install dependencies
RUN npm ci --legacy-peer-deps

# Note: Shared libraries are consumed as TypeScript source files, no build needed

# Build account application
RUN npx nx build account --configuration=production

# Production stage - serve with Nginx
FROM nginx:alpine

# Copy custom nginx configuration
COPY apps/account/nginx.conf /etc/nginx/nginx.conf

# Copy built application
COPY --from=builder /app/dist/apps/account /usr/share/nginx/html

# Create log directory
RUN mkdir -p /var/log/nginx

EXPOSE 80

# Start nginx
CMD ["nginx", "-g", "daemon off;"]
