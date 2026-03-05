# Build stage
FROM node:20-alpine AS builder

WORKDIR /app

# Copy package files
COPY package*.json ./
COPY client/package*.json ./client/
COPY server/package*.json ./server/

# Install dependencies
RUN npm install --workspaces

# Copy source code
COPY client ./client
COPY server ./server

# Build client
WORKDIR /app/client
RUN npm run build

# Build server
WORKDIR /app/server
RUN npm run build

# Production stage
FROM node:20-alpine

WORKDIR /app

# Copy server package files
COPY server/package*.json ./

# Install production dependencies only
RUN npm install --production

# Copy built files
COPY --from=builder /app/server/dist ./dist
COPY --from=builder /app/client/dist ./client/dist

EXPOSE 5000

CMD ["node", "dist/index.js"]
