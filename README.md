# Insurance Proposition Management System

A full-stack web application for managing insurance propositions and plans, built with Spring Boot and React.

## 🎯 Overview

This application provides a comprehensive solution for managing insurance propositions, including:
- Create, read, update, and delete (CRUD) operations for propositions
- Plan management within each proposition
- Advanced search and filtering capabilities
- Pagination and sorting
- Analytics dashboard with charts
- Responsive UI with SAP Fiori design principles

## 🛠 Tech Stack

### Backend
- **Java 17**
- **Spring Boot 3.5.5**
- **SQLite** - Embedded database
- **Springdoc OpenAPI** - API documentation (Swagger)

### Frontend
- **React 18** with TypeScript
- **TanStack Query v5** - Data fetching and caching
- **UI5 Web Components React** - UI component library
- **Vite** - Build tool

## 📦 Prerequisites

Before running the application, ensure you have the following installed:

- **Java Development Kit (JDK) 17 or higher**
  - Verify installation: `java -version`

- **Node.js 18 or higher** and **npm**
  - Verify installation: `node -v` and `npm -v`

## 🚀 Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/boris-stojanovic-fioneer/eh-2025-11-24-mihailo-simic.git
   cd eh-2025-11-24-mihailo-simic
   ```

2. **Backend Setup**
   ```bash
   cd backend
   # The Maven wrapper will automatically download dependencies
   ```

3. **Frontend Setup**
   ```bash
   cd ../frontend
   npm install
   ```

## ▶️ Running the Application

### Backend (Spring Boot)

From the `backend` directory:

```bash
./mvnw spring-boot:run
```

The backend server will start on **http://localhost:8080**

### Frontend (React)

From the `frontend` directory:

```bash
npm install
npm start
```

The frontend application will start on **http://localhost:3000**

### Accessing the Application

- **Frontend UI**: http://localhost:3000
- **Backend API**: http://localhost:8080
- **Swagger UI**: http://localhost:8080/swagger-ui.html

## 🐳 Running with Docker

If you prefer to run the app with Docker, install Docker (and Docker Compose), open a terminal in the project root and run:

```bash
# Build images and start backend + frontend (in background)
docker compose up --build

# Stop and remove containers
docker compose down
```

The compose setup will create any missing `backend/db` path and initialize an empty SQLite database file if needed.

## 🧪 Running Tests

### Cypress E2E Tests

From the `frontend` directory:

```bash
# Open Cypress Test Runner (interactive mode)
npx cypress open
```