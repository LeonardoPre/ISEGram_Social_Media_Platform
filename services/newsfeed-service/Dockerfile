FROM maven:3.9.9-eclipse-temurin-17 as builder
WORKDIR /app
COPY pom.xml .
RUN mvn dependency:go-offline
RUN mvn validate
COPY src/ ./src/
RUN mvn clean package -DskipTests=true -X

FROM eclipse-temurin:17 as prod
#RUN mkdir /app
COPY --from=builder /app/target/*.jar app.jar
ENTRYPOINT ["java","-jar","/app.jar"]