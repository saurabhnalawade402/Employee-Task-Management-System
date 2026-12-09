# Employee Task Management System

A full stack web application that helps teams create, assign and track tasks in one place. It is built with **React**, **Java Spring Boot** and **MySQL**, with the frontend and backend connected through a **REST API**.

**GitHub Repository:** https://github.com/saurabhnalawade402/Employee-Task-Management-System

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

## Screenshots

### Login
![Login](screenshots/login.png)

### Tasks
![Tasks](screenshots/tasks.png)

### Dashboard
![Dashboard](screenshots/dashboard.png)


## Database Structure

### users

| Column   | Type         | Notes                       |
|----------|--------------|-----------------------------|
| id       | BIGINT       | Primary key, auto increment |
| name     | VARCHAR(100) | Employee name               |
| email    | VARCHAR(100) | Unique                      |
| password | VARCHAR(255) | Stored encrypted            |
| role     | VARCHAR(20)  | ADMIN / EMPLOYEE            |

### tasks

| Column      | Type         | Notes                       |
|-------------|--------------|-----------------------------|
| id          | BIGINT       | Primary key, auto increment |
| title       | VARCHAR(150) | Task title                  |
| description | TEXT         | Task details                |
| status      | VARCHAR(20)  | TODO / IN_PROGRESS / DONE   |
| due_date    | DATE         | Deadline                    |
| assigned_to | BIGINT       | Foreign key to users.id     |

### Relationship

One user can have many tasks (one-to-many). Each task is assigned to one user.

```
users (1) ------< (many) tasks
```

## API Documentation

Base URL: `http://localhost:8080`

| Method | Endpoint                 | Description          | Auth Required |
|--------|--------------------------|----------------------|---------------|
| POST   | `/api/auth/register`     | Register a new user  | No            |
| POST   | `/api/auth/login`        | Log in a user        | No            |
| GET    | `/api/tasks`             | Get all tasks        | Yes           |
| GET    | `/api/tasks/{id}`        | Get one task         | Yes           |
| POST   | `/api/tasks`             | Create a task        | Yes           |
| PUT    | `/api/tasks/{id}`        | Update a task        | Yes           |
| DELETE | `/api/tasks/{id}`        | Delete a task        | Yes           |
| PUT    | `/api/tasks/{id}/status` | Update task status   | Yes           |
| GET    | `/api/users`             | Get all employees    | Yes           |
| GET    | `/api/dashboard/stats`   | Get task statistics  | Yes           |

### Sample Requests

**Register** (`POST /api/auth/register`)

```json
{
  "name": "Rahul Patil",
  "email": "rahul@example.com",
  "password": "password123"
}
```

**Login** (`POST /api/auth/login`)

```json
{
  "email": "rahul@example.com",
  "password": "password123"
}
```

**Create Task** (`POST /api/tasks`)

```json
{
  "title": "Fix login bug",
  "description": "Validate email format on login",
  "status": "TODO",
  "dueDate": "2026-12-20",
  "assignedTo": 2
}
```

**Update Task Status** (`PUT /api/tasks/1/status`)

```json
{
  "status": "IN_PROGRESS"
}
```

**Dashboard Statistics** (`GET /api/dashboard/stats`)

```json
{
  "totalTasks": 10,
  "todo": 4,
  "inProgress": 3,
  "done": 3
}
```

