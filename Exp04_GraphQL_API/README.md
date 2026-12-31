# Experiment 4: GraphQL API (express-graphql)
Run: `npm install` then `npm start`, open http://localhost:4000/graphql

Query:
    { hello students { id name age } }

Mutation:
    mutation { addStudent(name: "Riya", age: 20) { id name } }

Note: express-graphql is deprecated but used here as per the syllabus.
