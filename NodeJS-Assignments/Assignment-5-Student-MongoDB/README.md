# Assignment 5: Student Records REST API with MongoDB

## Run

```bash
npm install
npm start
```

Open http://localhost:3000/students

## Setup
Needs Node.js 18+ and MongoDB (local `mongod` or an Atlas URI). Copy `.env.example` to `.env` and set `MONGO_URI` before starting.

## API
- POST /students: 201 Created; 400 on invalid data or duplicate email
- GET /students?minAge=20: all students, optionally filtered
- GET /students/:id: 400 for an invalid ID, 404 if not found
- PUT /students/:id: update using $set
- DELETE /students/:id: delete

Sample POST body: `{"name":"Riya","email":"riya@example.com","age":21,"course":"CSE"}`
