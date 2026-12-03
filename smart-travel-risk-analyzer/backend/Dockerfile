# Multi-stage Dockerfile for Spring Boot Backend

# Stage 1: Build JAR using Maven
FROM maven:3.9-eclipse-temurin-17-alpine AS builder
WORKDIR /app
COPY pom.xml .
COPY mvnw .
COPY .mvn .mvn
RUN mvn dependency:go-offline -B
COPY src src
RUN mvn package -DskipTests -B

# Stage 2: Production JRE Execution Environment
FROM eclipse-temurin:17-jre-alpine
WORKDIR /app

# Run as non-root unprivileged user for security
RUN addgroup -S appgroup && adduser -S appuser -G appgroup \
    && mkdir -p /app/logs && chown -R appuser:appgroup /app
USER appuser:appgroup

COPY --from=builder --chown=appuser:appgroup /app/target/smart-travel-risk-analyzer-*.jar app.jar

ENV SPRING_PROFILES_ACTIVE=prod
EXPOSE 8081

# Healthcheck probe using Spring Boot Actuator
HEALTHCHECK --interval=30s --timeout=5s --start-period=30s --retries=3 \
  CMD wget --quiet --tries=1 --spider http://localhost:8081/actuator/health || exit 1

ENTRYPOINT ["java", "-jar", "app.jar"]
