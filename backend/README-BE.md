# Engagement Hub — Full-Stack Challenge (Backend)

The task involves creating a **RESTful web service** for managing insurance **Propositions** and their related **Plans**.  
The application should be implemented using the **Java** programming language and the **Spring Boot** framework.  
A **relational database** must be used — **SQLite** is required.

---

## Managing Propositions

A proposition represents an insurance product offering that can contain one or more plans.

Each proposition must have a unique name, and there is no limit to the number of propositions that can be created.

A proposition should include the following information:
- **Name** - Unique
- **Line of Business** (e.g., TRAVEL, AUTO, HOME, GADGET, HEALTH)
- **Status** (e.g., ACTIVE, INACTIVE, DRAFT)
- **Description** (optional field)

Users should be able to:
- Create new propositions
- View all propositions
- View individual proposition details, including all related plans
- Update proposition information
- Delete propositions

Searching and filtering by proposition name, line of business, and status must be supported.  
Pagination and sorting must also be implemented on the backend.
Validation must be implemented on the backend.

---

## Managing Plans

Each proposition can have one or more plans.  
Plans represent coverage tiers or pricing options within a proposition.

A plan should include the following information:
- **Name**
- **Base Premium** (decimal number)

Users should be able to:
- Create new plans as part of proposition creation
- Create, update and delete plans when editing a proposition
- View all plans associated with a specific proposition

Plans must always belong to a specific proposition.  
Deleting a proposition should remove all of its associated plans.
---

## Analytics

Provide REST endpoints to support the frontend dashboard:

1. **Average premium by proposition status**  
   Return data suitable for a bar chart that shows the average of plan base premiums grouped by proposition status.

2. **Daily count of created propositions**  
   Return data suitable for a time-series line chart that shows the number of propositions created per day based on the stored created date.

Design the exact API shapes and response models yourself. Ensure results are efficiently computed and can be filtered by reasonable parameters if needed.

---

## Setup

- Java 17 or newer is required
- Maven Wrapper (`mvnw`) is included; Maven installation is not required
- Run application:
  ```bash
  ./mvnw clean spring-boot:run
  ```
- By default, the application should run on port `8080`
- Include OpenAPI (Swagger) documentation  
  Default path: `http://localhost:8080/swagger-ui/index.html`

---

## Evaluation Criteria

### Compilation/Execution
- Can the application be built and run successfully?

### Code Structure
- **Separation of Concerns:** Clear distinction between controllers, services, and repositories.
- **Modularity:** Logical organization of components and layers.
- **Clarity:** Consistent and understandable project layout.

### Code Quality
- **Readability:** Code is easy to follow and consistent in style.
- **Naming Conventions:** Proper use of meaningful names.
- **DRY Principle:** No unnecessary repetition.
- **SOLID Principles:** Applied appropriately.

### Design
- **Entity Relationships:** Correct and consistent modeling of domain relationships.
- **Consistency:** Adherence to REST conventions and best practices.

### Functionalities
- **Expected Behavior:** CRUD and filtering work as intended.
- **Accuracy:** Data integrity and referential relationships are maintained.

### Documentation
- **README:** Instructions for running and using the application.
- **Swagger/OpenAPI:** Clear documentation of endpoints and payloads.
- **Comments:** Present where needed for complex logic.
- **Logging:** Meaningful logs for key application events.
