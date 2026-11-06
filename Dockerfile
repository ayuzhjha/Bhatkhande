FROM node:20-bookworm-slim

RUN apt-get update && apt-get install -y --no-install-recommends \
    default-jre-headless \
    procps \
    && rm -rf /var/lib/apt/lists/*

COPY --from=ghcr.io/basexdb/basex:latest /opt/basex /opt/basex
ENV PATH="/opt/basex/bin:${PATH}"

ENV BASEX_JVM="-Xmx256m"

WORKDIR /app

COPY dataset ./dataset

WORKDIR /app/backend
COPY backend/package*.json ./
RUN npm ci --only=production

COPY backend ./

COPY start.sh /app/start.sh
RUN chmod +x /app/start.sh

EXPOSE 5000

CMD ["/bin/bash", "/app/start.sh"]