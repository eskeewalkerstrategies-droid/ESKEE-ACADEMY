# ---------- Stage 1: build the React landing page ----------
FROM node:22-alpine AS web
WORKDIR /web
COPY frontend/package.json frontend/package-lock.json ./
RUN npm ci
COPY frontend/ ./
# VITE_API_URL stays empty: the page calls /api on the same origin.
RUN npm run build

# ---------- Stage 2: Python runtime serving API + static page ----------
FROM python:3.13-slim
ENV PYTHONDONTWRITEBYTECODE=1 PYTHONUNBUFFERED=1 PIP_NO_CACHE_DIR=1
WORKDIR /app
COPY backend/requirements.txt backend/requirements.txt
RUN pip install -r backend/requirements.txt
COPY backend/app backend/app
COPY --from=web /web/dist frontend/dist

ENV STATIC_DIR=/app/frontend/dist \
    DATABASE_PATH=/app/backend/data/leads.db \
    PORT=8000
RUN mkdir -p /app/backend/data
# Mount a persistent volume at /app/backend/data so leads survive redeploys.
VOLUME ["/app/backend/data"]

WORKDIR /app/backend
EXPOSE 8000
CMD ["sh", "-c", "uvicorn app.main:app --host 0.0.0.0 --port ${PORT:-8000} --proxy-headers --forwarded-allow-ips='*'"]
