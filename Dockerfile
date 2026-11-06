FROM node:20-bookworm-slim

COPY --from=eclipse-temurin:21-jre /opt/java/openjdk /opt/java/openjdk
ENV JAVA_HOME=/opt/java/openjdk
ENV PATH="${JAVA_HOME}/bin:${PATH}"

RUN apt-get update && apt-get install -y --no-install-recommends \
    procps \
    && rm -rf /var/lib/apt/lists/*

# BaseX 10.7 is required because npm 'basex' uses Digest MD5 authentication,
# which was deprecated and completely removed in BaseX 13.
COPY --from=ghcr.io/basexdb/basex:10.7 /opt/basex /opt/basex
ENV PATH="/opt/basex/bin:${PATH}"

# Consistent data directory across all working directories
ENV BASEX_JVM="-Xmx128m -Xms64m -XX:+UseSerialGC -Dorg.basex.path=/opt/basex/data"

WORKDIR /app

COPY dataset ./dataset

# Create BaseX database & set password to 1234 at build time
RUN mkdir -p /opt/basex/data && \
    basex -c "PASSWORD 1234" && \
    basex -c "CREATE DB Bhatkhande /app/dataset"

WORKDIR /app/backend
COPY backend/package*.json ./
RUN npm ci --only=production

COPY backend ./

COPY start.sh /app/start.sh
RUN chmod +x /app/start.sh

EXPOSE 5000

CMD ["/bin/bash", "/app/start.sh"]
