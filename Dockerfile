FROM node:22-bookworm-slim AS frontend
WORKDIR /app
COPY giftlink-frontend/package*.json ./
RUN npm ci --no-audit --no-fund
COPY giftlink-frontend/ ./
RUN npm run build

FROM node:22-bookworm-slim AS backend
ENV NODE_ENV=production
WORKDIR /app
COPY giftlink-backend/package*.json ./
RUN npm install --omit=dev --no-audit --no-fund
COPY giftlink-backend/ ./
COPY --from=frontend /app/build ./public
USER node
EXPOSE 3060
CMD ["node", "app.js"]
