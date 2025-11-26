# Insurance Proposition Management System

A full-stack web application for managing insurance propositions and plans, built with Spring Boot and React.

## 📋 Table of Contents

- [Overview](#overview)
- [Tech Stack](#tech-stack)
- [Prerequisites](#prerequisites)
- [Installation](#installation)
- [Running the Application](#running-the-application)
- [API Documentation](#api-documentation)
- [Project Structure](#project-structure)
- [Features](#features)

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
- **Spring Data JPA** - Data access layer
- **Hibernate** - ORM framework
- **SQLite** - Embedded database
- **Springdoc OpenAPI** - API documentation (Swagger)
- **Maven** - Build tool

### Frontend
- **React 18** with TypeScript
- **TanStack Query v5** - Data fetching and caching
- **React Router** - Navigation
- **UI5 Web Components React** - UI component library
- **Recharts** - Data visualization
- **Vite** - Build tool

## 📦 Prerequisites

Before running the application, ensure you have the following installed:

- **Java Development Kit (JDK) 17 or higher**
  - Download from [Oracle](https://www.oracle.com/java/technologies/downloads/) or [OpenJDK](https://openjdk.org/)
  - Verify installation: `java -version`

- **Node.js 18 or higher** and **npm**
  - Download from [nodejs.org](https://nodejs.org/)
  - Verify installation: `node -v` and `npm -v`

- **Git** (for cloning the repository)
  - Download from [git-scm.com](https://git-scm.com/)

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

## ✨ Features

### Backend Features
- ✅ RESTful API with full CRUD operations
- ✅ Advanced search with dynamic filtering
- ✅ Pagination and sorting
- ✅ Data validation (unique names, required plans)
- ✅ Custom exception handling with meaningful error messages
- ✅ Swagger/OpenAPI documentation
- ✅ Analytics endpoints for dashboard

### Frontend Features
- ✅ Responsive UI with SAP Fiori design
- ✅ Real-time search with field selection
- ✅ Sortable columns with backend integration
- ✅ Pagination controls with configurable page sizes
- ✅ Form validation with user-friendly error messages
- ✅ Analytics dashboard with charts
- ✅ Plan management within propositions
- ✅ Optimistic UI updates with TanStack Query

### Validation Rules
- Proposition name must be unique
- At least one plan is required per proposition
- Plan name and base premium are required
- Base premium must be greater than 0s
