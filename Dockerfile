# Multi-stage unified build for full-stack Impactifly

# Step 1: Build Java Server
FROM maven:3.9.6-eclipse-temurin-21-alpine AS server-builder
WORKDIR /build/server
COPY server/pom.xml .
RUN mvn dependency:go-offline -B
COPY server/src ./src
RUN mvn package -DskipTests -B

# Step 2: Build React Client
FROM node:20-alpine AS client-builder
WORKDIR /build/client
COPY client/package*.json ./
RUN npm ci
COPY client/ .
RUN npm run build

# Step 3: Production Runtime (Alpine JRE + Nginx + Supervisord)
FROM eclipse-temurin:21-jre-alpine
WORKDIR /app

RUN apk add --no-cache nginx supervisor

# Copy Nginx static assets and config
COPY --from=client-builder /build/client/dist /usr/share/nginx/html
COPY client/nginx.conf /etc/nginx/http.d/default.conf

# Copy compiled Java server
COPY --from=server-builder /build/server/target/*.jar /app/app.jar

# Configure Supervisor to manage both Nginx and Spring Boot processes
RUN mkdir -p /etc/supervisor/conf.d
RUN echo '[supervisord]' > /etc/supervisor/supervisord.conf && \
    echo 'nodaemon=true' >> /etc/supervisor/supervisord.conf && \
    echo '[program:nginx]' >> /etc/supervisor/supervisord.conf && \
    echo 'command=nginx -g "daemon off;"' >> /etc/supervisor/supervisord.conf && \
    echo 'autostart=true' >> /etc/supervisor/supervisord.conf && \
    echo 'autorestart=true' >> /etc/supervisor/supervisord.conf && \
    echo '[program:spring-boot]' >> /etc/supervisor/supervisord.conf && \
    echo 'command=java -Xms256m -Xmx512m -jar /app/app.jar' >> /etc/supervisor/supervisord.conf && \
    echo 'autostart=true' >> /etc/supervisor/supervisord.conf && \
    echo 'autorestart=true' >> /etc/supervisor/supervisord.conf

EXPOSE 80 18080

CMD ["/usr/bin/supervisord", "-c", "/etc/supervisor/supervisord.conf"]
