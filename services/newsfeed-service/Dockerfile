FROM openjdk:8-jdk-slim
WORKDIR /app
ARG JAR_FILE=target/app.jar
COPY target/openapi-spring-1.0.0.jar app.jar
EXPOSE 8080
ENTRYPOINT ["java", "-jar", "app.jar"]