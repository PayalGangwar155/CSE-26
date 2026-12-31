# Experiment 5: GET, POST, PUT, DELETE routes
Run: `node server.js`

Test (Postman, Thunder Client, or curl in Git Bash):

    curl http://localhost:3000/items
    curl -X POST http://localhost:3000/items -d '{"name":"Book"}'
    curl -X PUT http://localhost:3000/items/1 -d '{"name":"Pencil"}'
    curl -X DELETE http://localhost:3000/items/1
