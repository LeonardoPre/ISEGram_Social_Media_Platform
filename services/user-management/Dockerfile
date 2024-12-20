# Todo: Add image service together with its db image to docker-compose.yml.  

FROM maven:3.9.9-eclipse-temurin-23 AS build
WORKDIR /app

COPY pom.xml .
RUN mvn dependency:go-offline -B

COPY src ./src
RUN mvn package -DskipTests

FROM eclipse-temurin:23-jre
WORKDIR /app

EXPOSE 8081

COPY --from=build /app/target/user-management-0.0.1-SNAPSHOT.jar app.jar

ENTRYPOINT ["java", "-jar", "app.jar"]
