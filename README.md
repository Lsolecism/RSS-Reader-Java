# MyCute RSS Reader

A full-stack RSS reader application with user subscriptions, email notifications, and music playback.

## Tech Stack

**Backend:**
- Java 17 + Spring Boot 3.4
- Spring Security + JWT Authentication
- MyBatis Plus + MySQL
- Redis + RabbitMQ
- Rome (RSS/Atom parsing)
- Apache Tika (file type detection)

**Frontend:**
- Vue 3 + Vite
- Element Plus + Tailwind CSS
- Pinia (state management)
- Vue Router
- Axios

## Prerequisites

- Java 17+
- Maven 3.8+
- Node.js 18+
- MySQL 8.0+
- Redis
- RabbitMQ

## Quick Start

### 1. Infrastructure

```bash
cd backend
docker-compose up -d   # Starts RabbitMQ
```

Start MySQL and Redis independently.

### 2. Backend

```bash
cd backend
cp src/main/resources/application-template.properties src/main/resources/application.properties
# Edit application.properties with your credentials
./mvnw spring-boot:run
```

The API server starts on `http://localhost:5000`.

### 3. Frontend

```bash
cd frontend
npm install
npm run dev
```

The dev server starts on `http://localhost:5173`.

## Project Structure

```
├── backend/
│   └── src/main/java/org/example/mycute/
│       ├── configuration/   # Spring config (Security, Redis, RabbitMQ)
│       ├── controller/      # REST controllers
│       ├── domain/          # Entities & DTOs
│       ├── filter/          # JWT auth filter
│       ├── mapper/          # MyBatis mappers
│       ├── security/        # Custom user details
│       ├── service/         # Business logic
│       └── utils/           # Utilities (JWT, Tika, image)
├── frontend/
│   └── src/
│       ├── components/      # Vue components
│       ├── router/          # Vue Router config
│       ├── stores/          # Pinia stores
│       ├── utils/           # Utility functions
│       └── views/           # Page views
```

## Features

- RSS/Atom feed subscription and parsing
- User registration & JWT-based authentication
- Email notifications via RabbitMQ message queue
- File upload (user avatars)
- Music playback
- Feedback system
