# Employee Task Management System

A full stack web application that helps teams create, assign and track tasks in one place. It is built with **React**, **Java Spring Boot** and **MySQL**, with the frontend and backend connected through a **REST API**.

## Project Highlights

- End-to-end flow from the React UI to the MySQL database
- User registration, login and protected routes
- Full task management: create, update, delete and assign
- Dashboard that summarizes task statistics

## Features

- User registration and login
- Protected pages for logged-in users
- Create, update and delete tasks
- Assign tasks to employees
- Update task status
- Dashboard with task statistics

## Tech Stack

| Layer    | Technology        |
|----------|-------------------|
| Frontend | React             |
| Backend  | Java, Spring Boot |
| Database | MySQL             |
| API      | REST              |

## How It Works

1. The React frontend sends HTTP requests to the REST API.
2. The Spring Boot backend processes each request.
3. The backend reads and saves data in MySQL.
4. The response is returned to React, which updates the screen.

## Getting Started

### Prerequisites

- JDK
- Maven (or the included Maven wrapper)
- Node.js and npm
- MySQL Server

### 1. Create the database

```sql
CREATE DATABASE your_database_name;
```

### 2. Configure the backend

Update `src/main/resources/application.properties`:

```properties
spring.datasource.url=jdbc:mysql://localhost:3306/your_database_name
spring.datasource.username=your_mysql_username
spring.datasource.password=your_mysql_password
```

Do not commit your real password to GitHub.

### 3. Run the backend

From the backend folder:

```bash
.\mvnw.cmd spring-boot:run
```

The backend runs on `http://localhost:8080` by default.

### 4. Run the frontend

From the frontend folder:

```bash
npm install
npm run dev
```

Open the URL shown in the terminal.

## Usage

1. Register a new account.
2. Log in.
3. Create a task and assign it to an employee.
4. Update the task status as work progresses.
5. Check the dashboard for task statistics.

