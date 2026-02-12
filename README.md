# Product Management System

A full-stack CRUD application for managing products, built with Spring Boot and React.

## Technologies

*   **Backend**: Java Spring Boot, Spring Data JPA, H2 Database
*   **Frontend**: React.js, Axios, CSS
*   **Build Tools**: Maven (Backend), npm (Frontend)

## Project Structure

```
prod_man_sys/
├── backend/            # Spring Boot Application
│   ├── src/
│   ├── pom.xml
│   └── ...
└── frontend/           # React Application
    ├── public/
    ├── src/
    ├── package.json
    └── ...
```

## Setup Instructions

### Prerequisites
*   Java 17 or higher
*   Maven 3.6+
*   Node.js 14+ and npm

### 1. Backend Setup (Spring Boot)

1.  Navigate to the `backend` directory:
    ```bash
    cd backend
    ```
2.  Run the application using Maven:
    ```bash
    mvn spring-boot:run
    ```
    *Alternatively, you can build the JAR and run it:*
    ```bash
    mvn clean install
    java -jar target/pms-0.0.1-SNAPSHOT.jar
    ```
3.  The backend server will start at `http://localhost:8080`.

### 2. Frontend Setup (React + Vite)

1.  Navigate to the `frontend` directory:
    ```bash
    cd frontend
    ```
2.  Install dependencies:
    ```bash
    npm install
    ```
3.  Start the development server:
    ```bash
    npm run dev
    ```
4.  The application will open in your browser at `http://localhost:5173`.

## API Endpoints

Base URL: `http://localhost:8080/api/products`

| Method | Endpoint | Description |
| :--- | :--- | :--- |
| `GET` | `/` | Get all products |
| `GET` | `/{id}` | Get product by ID |
| `POST` | `/` | Create a new product |
| `PUT` | `/{id}` | Update an existing product |
| `DELETE` | `/{id}` | Delete a product |

### Example JSON Payload (Create/Update)

```json
{
  "name": "Gaming Laptop",
  "category": "Electronics",
  "price": 1299.99,
  "quantity": 50,
  "description": "High-performance gaming laptop with RTX 3060"
}
```

## H2 Database Console

You can access the in-memory database console at:
*   **URL**: `http://localhost:8080/h2-console`
*   **JDBC URL**: `jdbc:h2:mem:testdb`
*   **User Name**: `sa`
*   **Password**: `password`

## Features

*   **View Products**: See a list of all products in a table.
*   **Add Product**: Form to create a new product with validation.
*   **Edit Product**: Update existing product details.
*   **Delete Product**: Remove a product from the database.
*   **Validation**: Backend and Frontend validation for required fields and numeric constraints.
