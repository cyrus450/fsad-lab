const { createYoga, createSchema } = require('graphql-yoga');
const employees = require('./db.json').employees;

const schema = createSchema({
  typeDefs: `
    type Employee { id: ID!, firstName: String!, lastName: String!, email: String! }
    input EmployeeInput { firstName: String!, lastName: String!, email: String! }
    type Query { employees: [Employee!]! }
    type Mutation {
      addEmployee(input: EmployeeInput!): Employee!
      updateEmployee(id: ID!, input: EmployeeInput!): Employee!
      deleteEmployee(id: ID!): ID
    }`,
  resolvers: {
    Query: { employees: () => employees },
    Mutation: {
      addEmployee: (_, { input }) => {
        const e = { id: Date.now(), ...input };
        employees.push(e);
        return e;
      },
      updateEmployee: (_, { id, input }) => {
        const employee = employees.find(e => String(e.id) === id);
        if (!employee) throw new Error('Employee not found');
        return Object.assign(employee, input);
      },
      deleteEmployee: (_, { id }) => {
        const index = employees.findIndex(e => String(e.id) === id);
        if (index < 0) return null;
        employees.splice(index, 1);
        return id;
      },
    },
  },
});

module.exports = createYoga({ schema, graphqlEndpoint: '/graphql' });
