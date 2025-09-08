# Docker Setup for Module Federation with Nginx

This project uses separate Docker containers for each microfrontend application, each with its own Nginx server.

## Architecture

- **Shell App** (Host): Runs on port 4200 (with Nginx on port 80 inside container)
- **Agent App** (Microfrontend): Runs on port 4201 (with Nginx on port 80 inside container)
- **Account App** (Microfrontend): Runs on port 4202 (with Nginx on port 80 inside container)

Each container includes:
- Angular app built for production
- Nginx server for static file serving
- CORS headers for module federation
- Health check endpoints

## Running with Individual Docker Commands

### Build All Images
```bash
# Build all Docker images (each with Nginx)
npm run docker:build:all

# Or build individually
npm run docker:build:agent
npm run docker:build:account
npm run docker:build:shell
```

### Run All Services
```bash
# Run all containers (each with Nginx)
npm run docker:run:all

# Or run individually
npm run docker:run:agent
npm run docker:run:account
npm run docker:run:shell
```

### Stop and Clean Up
```bash
# Stop all containers
npm run docker:stop:all

# Remove all containers
npm run docker:rm:all

# Stop and remove all containers
npm run docker:clean
```

### Manual Docker Commands
```bash
# Build images
docker build -f apps/agent/Dockerfile -t agent-app .
docker build -f apps/account/Dockerfile -t account-app .
docker build -f apps/shell/Dockerfile -t shell-app .

# Run containers
docker run -d --name agent-container -p 4201:80 agent-app
docker run -d --name account-container -p 4202:80 account-app
docker run -d --name shell-container -p 4200:80 shell-app

# Stop containers
docker stop agent-container account-container shell-container

# Remove containers
docker rm agent-container account-container shell-container
```

## Development Mode

For development, you can run the apps individually:

```bash
# Terminal 1 - Agent
npm run dev:agent

# Terminal 2 - Account  
npm run dev:account

# Terminal 3 - Shell
npm run dev:shell
```

## Accessing the Applications

### Individual Containers (Each with Nginx)
- **Shell (Host)**: http://localhost:4200
- **Agent**: http://localhost:4201
- **Account**: http://localhost:4202

### Health Checks
- **Shell Health**: http://localhost:4200/health
- **Agent Health**: http://localhost:4201/health
- **Account Health**: http://localhost:4202/health

## Module Federation Configuration

### Module Federation URLs
The shell app is configured to load microfrontends from:
- Agent: `/agent/remoteEntry.js`
- Account: `/account/remoteEntry.js`

### Direct Access URLs
- Agent: `http://localhost:4201/remoteEntry.js`
- Account: `http://localhost:4202/remoteEntry.js`

## Troubleshooting

1. **CORS Issues**: Make sure all services are running and accessible
2. **Network Issues**: Check that all containers are on the same Docker network
3. **Build Issues**: Ensure all dependencies are installed and libs are copied
4. **Type Declaration Issues**: If you get "Cannot find module" errors for remote routes, make sure `apps/shell/src/remotes.d.ts` exists with proper type declarations

## File Structure

```
├── apps/
│   ├── shell/           # Host application
│   ├── agent/           # Microfrontend
│   └── account/         # Microfrontend
├── libs/                # Shared libraries
├── docker-compose.yml   # Docker orchestration
└── Dockerfile files     # Individual app Dockerfiles
```
