# Student REST API (Express + MongoDB)

## Setup
    npm install
    npm start
MongoDB must be running locally, or set the MONGO_URI environment variable.

## Endpoints
| Method | URL | Action |
|---|---|---|
| POST | /students | Add a student |
| GET | /students | Get all students |
| PUT | /students/:id | Update a student |
| DELETE | /students/:id | Delete a student |

## Sample body
    { "name": "Riya", "age": 21, "course": "IT" }

## Structure
    server.js
    models/Student.js
    routes/students.js
