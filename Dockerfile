FROM node:22-bookworm-slim

WORKDIR /app
RUN chown node:node /app
USER node

# Install exactly the versions in package-lock.json, without lifecycle scripts.
COPY --chown=node:node package.json package-lock.json ./
RUN npm ci --ignore-scripts --no-audit --no-fund

# Copy only the files needed by this repository.
COPY --chown=node:node index.html vite.config.js ./
COPY --chown=node:node src/ ./src/
COPY --chown=node:node public/ ./public/

# The Vite development server stores accounts and character progress here.
RUN mkdir -p /app/.local_data

EXPOSE 5173

# The API and game WebSocket are implemented in configureServer().
# They are not available in a static Vite production build.
CMD ["./node_modules/.bin/vite", "--host", "0.0.0.0", "--port", "5173", "--strictPort"]
