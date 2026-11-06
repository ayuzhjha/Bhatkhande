FROM node:20-bookworm-slim

COPY --from=eclipse-temurin:21-jre /opt/java/openjdk /opt/java/openjdk
ENV JAVA_HOME=/opt/java/openjdk
ENV PATH="${JAVA_HOME}/bin:${PATH}"

RUN apt-get update && apt-get install -y --no-install-recommends \
    procps \
    && rm -rf /var/lib/apt/lists/*

COPY --from=ghcr.io/basexdb/basex:latest /opt/basex /opt/basex
ENV PATH="/opt/basex/bin:${PATH}"

ENV BASEX_JVM="-Xmx128m -Xms64m -XX:+UseSerialGC"

# Explicit shared data directory for both standalone basex and basexserver
ENV BASEX_PATH=/app/basex-data

WORKDIR /app

COPY dataset ./dataset

# Create BaseX database at build time (cache bust: v2)
RUN basex -c "ALTER PASSWORD admin 1234" && \
    basex -c "CREATE DB Bhatkhande /app/dataset" && \
    echo "Build-time basex data dir:" && ls -la /app/basex-data/ 2>/dev/null || true

WORKDIR /app/backend
COPY backend/package*.json ./
RUN npm ci --only=production

COPY backend ./

COPY start.sh /app/start.sh
RUN chmod +x /app/start.sh

EXPOSE 5000

CMD ["/bin/bash", "/app/start.sh"]