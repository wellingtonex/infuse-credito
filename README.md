# 💳 Infuse Crédito

O **Infuse.Crédito** é um sistema desenvolvido em **Spring Boot 3** com **REST API**, voltado para consultas e processamento de crédito.  
O projeto utiliza **Docker Compose** para orquestrar seus serviços — incluindo backend, frontend e infraestrutura de mensageria com **Kafka** e **Kafka UI**.

---

## 🚀 Tecnologias Utilizadas

- **Java 21** + **Spring Boot 3**
- **SGDB Postgres**
- **REST API** documentada com **Swagger**
- **Angular** (Frontend)
- **Apache Kafka** (Mensageria)
- **Kafka UI** (Interface de visualização de mensagens)
- **Docker Compose** (Orquestração dos serviços)

---

## 🧩 Estrutura dos Serviços

Ao executar o `docker compose up` na raiz do projeto, serão inicializados os seguintes serviços:

| Serviço        | Descrição                           | URL de acesso                                                                                      |
| -------------- | ----------------------------------- | -------------------------------------------------------------------------------------------------- |
| **Backend**    | API principal do sistema            | [http://localhost:8080](http://localhost:8080)                                                     |
| **Swagger UI** | Documentação da API                 | [http://localhost:8080/api/swagger-ui/index.html](http://localhost:8080/api/swagger-ui/index.html) |
| **Frontend**   | Interface web do sistema            | [http://localhost:4200](http://localhost:4200)                                                     |
| **Kafka UI**   | Interface de administração do Kafka | [http://localhost:8082](http://localhost:8082)                                                     |

---

## 🧠 Funcionalidades Principais

- Exposição de endpoints REST para consultas de créditos.
- Emissão de logs de consultas enviadas para um **tópico Kafka** (`consulta-credito-log`).
- Visualização dos logs diretamente no **Kafka UI**.

---

## 🧾 Logs via Kafka

O sistema publica eventos de log no tópico `consulta-credito-log`.  
Esses eventos podem ser visualizados via **Kafka UI** no seguinte endereço:

👉 [http://localhost:8082/ui/clusters/local/all-topics/consulta-credito-log/messages?keySerde=String&valueSerde=String&limit=100](http://localhost:8082/ui/clusters/local/all-topics/consulta-credito-log/messages?keySerde=String&valueSerde=String&limit=100)

---

## 🧰 Executando o Projeto

### Pré-requisitos

- **Docker** e **Docker Compose** instalados.

> 💡 **Importante:**  
> Os dados de conexão com a base de dados encontram-se no arquivo **`.env`** na raiz do projeto.  
> Certifique-se de revisar e ajustar as variáveis conforme o ambiente antes de executar o sistema.

### Passos para execução

1. Clone o repositório:

```bash
git clone https://github.com/sua-organizacao/infuse.credito.git
cd infuse.credito
```

2. Subir o serviço e suas dependnecias

```bash
docker compose up
```

3. Frontend:

   [http://localhost:4200](http://localhost:4200)

4. Documentação API

   [http://localhost:8080/api/swagger-ui/index.html](http://localhost:8080/api/swagger-ui/index.html)

5. Kafka-ui

   [http://localhost:8082/ui/clusters/local/all-topics/consulta-credito-log/messages?keySerde=String&valueSerde=String&limit=100]
   (http://localhost:8082/ui/clusters/local/all-topics/consulta-credito-log/messages?keySerde=String&valueSerde=String&limit=100)
