Simple Task Manager Backend

A RESTful Task Manager API built using Node.js, Express.js, MongoDB, and Mongoose following the MVC architecture pattern.

This project was built independently as a learning project while studying backend development. The goal was to apply concepts such as routing, controllers, models, CRUD operations, filtering, sorting, and pagination without relying on tutorial code.

⸻

Features

* Create a new task
* Get all tasks
* Get a single task by ID
* Update a task
* Delete a task
* Filter tasks using query parameters
* Sort tasks
* Pagination support
* MongoDB integration with Mongoose
* MVC folder structure
* Environment variable configuration

⸻

Tech Stack

* Node.js
* Express.js
* MongoDB
* Mongoose
* Dotenv

⸻

Project Structure

simple-task-manager-backend/
├── config/
│   └── db.js
├── models/
│   └── taskModel.js
├── controllers/
│   └── taskController.js
├── routes/
│   └── taskRoute.js
├── .env
├── .gitignore
├── package.json
└── server.js

⸻

Installation

Clone the repository

git clone <repository-url>
cd simple-task-manager-backend

Install dependencies

npm install

Configure environment variables

Create a .env file in the root directory:

DATABASE=your_mongodb_connection_string

Start the server

npm start

or

node server.js

⸻

API Endpoints

Create Task

POST /api/v1/tasks

Example Request Body:

{
  "task": "Complete backend project",
  "status": false
}

⸻

Get All Tasks

GET /api/v1/tasks

⸻

Get Single Task

GET /api/v1/tasks/:id

⸻

Update Task

PATCH /api/v1/tasks/:id

⸻

Delete Task

DELETE /api/v1/tasks/:id

⸻

Query Features

Filtering

GET /api/v1/tasks?status=true

Sorting

GET /api/v1/tasks?sort=task

Descending order:

GET /api/v1/tasks?sort=-task

Pagination

GET /api/v1/tasks?page=2&limit=5

Combined Example

GET /api/v1/tasks?status=true&sort=task&page=1&limit=10

⸻

Learning Objectives

This project was built to practice:

* Express routing
* MVC architecture
* MongoDB and Mongoose
* CRUD operations
* Async/Await
* Error handling basics
* Filtering, sorting, and pagination
* Environment variables
* Backend project structure

⸻

Future Improvements

* Global error handling middleware
* Request validation
* Authentication and authorization
* Advanced filtering operators
* API documentation
* Unit and integration testing
* Deployment

⸻

Author

Manavendrasinh Jadeja

Backend learning project built while following Jonas Schmedtmann’s Node.js course.
# StationeryHub-beckend
