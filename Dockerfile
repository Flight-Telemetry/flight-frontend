# Development Dockerfile (with hot reload)
FROM node:20-alpine

WORKDIR /app

# Configure npm registry and retry settings
RUN npm config set registry https://registry.npmjs.org/ && \
    npm config set fetch-retries 5 && \
    npm config set fetch-retry-mintimeout 20000 && \
    npm config set fetch-retry-maxtimeout 120000

# Copy package files
COPY package*.json ./

# Install dependencies with retry logic
RUN npm ci --legacy-peer-deps || \
    (echo "Retrying npm install..." && sleep 5 && npm ci --legacy-peer-deps) || \
    (echo "Retrying with npm install..." && npm install --legacy-peer-deps)

# Copy source code
COPY . .

# Expose Vite dev server port
EXPOSE 5173

# Start development server
CMD ["npm", "run", "dev", "--", "--host", "0.0.0.0"]

