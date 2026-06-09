# Stage 1: Build the frontend
FROM node:20-alpine AS frontend-builder
WORKDIR /app/frontend
COPY frontend/package*.json ./
RUN npm install
COPY frontend/ ./
RUN npm run build

# Stage 2: Build the backend
FROM node:20-alpine AS backend-builder
WORKDIR /app/backend
COPY backend/package*.json ./
RUN npm install
COPY backend/ ./
RUN npx prisma generate
RUN npm run build

# Stage 3: Production Image
FROM node:20-alpine
WORKDIR /app

# Setup production backend
COPY --from=backend-builder /app/backend/package*.json ./backend/
COPY --from=backend-builder /app/backend/node_modules ./backend/node_modules
COPY --from=backend-builder /app/backend/dist ./backend/dist
COPY --from=backend-builder /app/backend/prisma ./backend/prisma
COPY --from=backend-builder /app/backend/prisma.config.ts ./backend/prisma.config.ts

# Copy compiled frontend into place so Express can serve it
COPY --from=frontend-builder /app/frontend/dist ./frontend/dist

# Expose API port
EXPOSE 5000

# Run Prisma Migrations and start the app
WORKDIR /app/backend
CMD npx prisma db push && node dist/server.js
