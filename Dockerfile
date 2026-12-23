
FROM eclipse-temurin:21-jdk AS build

WORKDIR /app

COPY .mvn .mvn
COPY mvnw pom.xml ./

RUN chmod +x mvnw
RUN ./mvnw dependency:go-offline -B

COPY src ./src

RUN ./mvnw clean package -DskipTests -B

FROM eclipse-temurin:21-jre

WORKDIR /app

RUN groupadd -r agentapp && \
    useradd -r -g agentapp agentapp && \
    mkdir -p /app/workspaces && \
    chown -R agentapp:agentapp /app

COPY --from=build /app/target/*.jar /app/app.jar

ENV PORT=8080
ENV AGENT_WORKSPACE_ROOT=/app/workspaces

USER agentapp

EXPOSE 8080

ENTRYPOINT ["java", "-jar", "/app/app.jar"]
