const express = require('express');
const { graphqlHTTP } = require('express-graphql');
const { buildSchema } = require('graphql');

const students = [{ id: '1', name: 'Aman', age: 21 }];

const schema = buildSchema(`
  type Student { id: ID!, name: String!, age: Int! }
  type Query {
    hello: String
    students: [Student]
    student(id: ID!): Student
  }
  type Mutation { addStudent(name: String!, age: Int!): Student }
`);

const root = {
  hello: () => 'Hello World from GraphQL',
  students: () => students,
  student: ({ id }) => students.find((s) => s.id === id),
  addStudent: ({ name, age }) => {
    const student = { id: String(students.length + 1), name, age };
    students.push(student);
    return student;
  },
};

const app = express();
app.use('/graphql', graphqlHTTP({ schema, rootValue: root, graphiql: true }));
app.listen(4000, () => console.log('GraphiQL: http://localhost:4000/graphql'));
