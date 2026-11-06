FROM node:20-bookworm-slim

COPY --from=eclipse-temurin:21-jre /opt/java/openjdk /opt/java/openjdk
ENV JAVA_HOME=/opt/java/openjdk
ENV PATH="${JAVA_HOME}/bin:${PATH}"

RUN apt-get update && apt-get install -y --no-install-recommends \
    procps \
    && rm -rf /var/lib/apt/lists/*

# BaseX 12 supports Digest MD5 authentication used by the npm 'basex' package
# (BaseX 13 removed MD5 auth, which caused 'Access denied' errors)
COPY --from=ghcr.io/basexdb/basex:12 /opt/basex /opt/basex
ENV PATH="/opt/basex/bin:${PATH}"

ENV BASEX_JVM="-Xmx128m -Xms64m -XX:+UseSerialGC"

WORKDIR /app

COPY dataset ./dataset

# Create BaseX database & set admin password to 1234 at build time
RUN basex -c "ALTER PASSWORD admin 1234" && \
    basex -c "CREATE DB Bhatkhande /app/dataset"

WORKDIR /app/backend
COPY backend/package*.json ./
RUN npm ci --only=production

COPY backend ./

COPY start.sh /app/start.sh
RUN chmod +x /app/start.sh

EXPOSE 5000

CMD ["/bin/bash", "/app/start.sh"]
