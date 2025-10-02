# Etapa de build (com Maven) usando Eclipse Temurin
FROM eclipse-temurin:17-jdk-alpine as build

# Instala Maven
RUN apk add --no-cache maven

# Define diretório de trabalho
WORKDIR /app

# Copia arquivos do projeto
COPY pom.xml .
COPY src ./src

# Compila o projeto, sem rodar testes
RUN mvn clean package -DskipTests

# Etapa de runtime (somente JRE) usando Temurin JRE Alpine
FROM eclipse-temurin:17-jre-alpine

WORKDIR /app

# Copia o JAR da etapa de build
COPY --from=build /app/target/credito-0.0.1-SNAPSHOT.jar app.jar

# Expõe a porta padrão da aplicação Spring Boot
EXPOSE 8080

# Comando para rodar a aplicação
ENTRYPOINT ["java", "-jar", "app.jar"]
