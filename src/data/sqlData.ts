import { SQLProblem } from '../types';

export const SQL_PROBLEMS: SQLProblem[] = [
  {
    id: 175,
    title: 'Combine Two Tables',
    difficulty: 'Easy',
    category: 'JOINs',
    description: `Write a solution to report the first name, last name, city, and state of each person in the \`Person\` table. If the address of a \`personId\` is not present in the \`Address\` table, report \`null\` instead.

Return the result table in any order.`,
    schemaDetails: [
      {
        tableName: 'Person',
        columns: [
          { name: 'personId', type: 'INT', isKey: true },
          { name: 'lastName', type: 'VARCHAR' },
          { name: 'firstName', type: 'VARCHAR' },
        ],
        sampleData: [
          { personId: 1, lastName: 'Wang', firstName: 'Allen' },
          { personId: 2, lastName: 'Alice', firstName: 'Bob' },
        ],
      },
      {
        tableName: 'Address',
        columns: [
          { name: 'addressId', type: 'INT', isKey: true },
          { name: 'personId', type: 'INT' },
          { name: 'city', type: 'VARCHAR' },
          { name: 'state', type: 'VARCHAR' },
        ],
        sampleData: [
          { addressId: 1, personId: 2, city: 'New York City', state: 'New York' },
        ],
      },
    ],
    initialQuery: `SELECT 
  p.firstName, 
  p.lastName, 
  a.city, 
  a.state
FROM Person p
LEFT JOIN Address a ON p.personId = a.personId;`,
    expectedResult: [
      { firstName: 'Allen', lastName: 'Wang', city: null, state: null },
      { firstName: 'Bob', lastName: 'Alice', city: 'New York City', state: 'New York' },
    ],
    solutionQuery: `SELECT p.firstName, p.lastName, a.city, a.state\nFROM Person p\nLEFT JOIN Address a ON p.personId = a.personId;`,
    explanation: 'Since the question requests city and state information even if the address does not exist for a person, a `LEFT JOIN` (or LEFT OUTER JOIN) is used to preserve all records from the left `Person` table and fill missing address records with NULL.',
  },
  {
    id: 176,
    title: 'Second Highest Salary',
    difficulty: 'Medium',
    category: 'Subqueries & Aggregations',
    description: `Write a solution to find the second highest distinct salary from the \`Employee\` table. If there is no second highest salary, return \`null\` (or NULL).`,
    schemaDetails: [
      {
        tableName: 'Employee',
        columns: [
          { name: 'id', type: 'INT', isKey: true },
          { name: 'salary', type: 'INT' },
        ],
        sampleData: [
          { id: 1, salary: 100 },
          { id: 2, salary: 200 },
          { id: 3, salary: 300 },
        ],
      },
    ],
    initialQuery: `SELECT 
  MAX(salary) AS SecondHighestSalary
FROM Employee
WHERE salary < (SELECT MAX(salary) FROM Employee);`,
    expectedResult: [
      { SecondHighestSalary: 200 },
    ],
    solutionQuery: `SELECT MAX(salary) AS SecondHighestSalary FROM Employee WHERE salary < (SELECT MAX(salary) FROM Employee);`,
    explanation: 'Using `MAX(salary)` wrapped inside a condition `WHERE salary < (SELECT MAX(salary) FROM Employee)` automatically yields `NULL` if only 1 distinct salary exists, satisfying the edge-case constraint.',
  },
  {
    id: 181,
    title: 'Employees Earning More Than Their Managers',
    difficulty: 'Easy',
    category: 'Self JOINs',
    description: `Write a solution to find the employees who earn more than their managers.

Return the result table in any order.`,
    schemaDetails: [
      {
        tableName: 'Employee',
        columns: [
          { name: 'id', type: 'INT', isKey: true },
          { name: 'name', type: 'VARCHAR' },
          { name: 'salary', type: 'INT' },
          { name: 'managerId', type: 'INT' },
        ],
        sampleData: [
          { id: 1, name: 'Joe', salary: 70000, managerId: 3 },
          { id: 2, name: 'Henry', salary: 80000, managerId: 4 },
          { id: 3, name: 'Sam', salary: 60000, managerId: null },
          { id: 4, name: 'Max', salary: 90000, managerId: null },
        ],
      },
    ],
    initialQuery: `SELECT 
  e.name AS Employee
FROM Employee e
JOIN Employee m ON e.managerId = m.id
WHERE e.salary > m.salary;`,
    expectedResult: [
      { Employee: 'Joe' },
    ],
    solutionQuery: `SELECT e.name AS Employee FROM Employee e JOIN Employee m ON e.managerId = m.id WHERE e.salary > m.salary;`,
    explanation: 'A self-join connects the employee row `e` with their corresponding manager row `m` on `e.managerId = m.id`. Filtering with `WHERE e.salary > m.salary` extracts only employees whose salary exceeds their manager.',
  },
  {
    id: 182,
    title: 'Duplicate Emails',
    difficulty: 'Easy',
    category: 'GROUP BY & HAVING',
    description: `Write a solution to report all the duplicate emails. Note that it is guaranteed that the email field is not NULL.

Return the result table in any order.`,
    schemaDetails: [
      {
        tableName: 'Person',
        columns: [
          { name: 'id', type: 'INT', isKey: true },
          { name: 'email', type: 'VARCHAR' },
        ],
        sampleData: [
          { id: 1, email: 'a@b.com' },
          { id: 2, email: 'c@d.com' },
          { id: 3, email: 'a@b.com' },
        ],
      },
    ],
    initialQuery: `SELECT 
  email AS Email
FROM Person
GROUP BY email
HAVING COUNT(email) > 1;`,
    expectedResult: [
      { Email: 'a@b.com' },
    ],
    solutionQuery: `SELECT email AS Email FROM Person GROUP BY email HAVING COUNT(email) > 1;`,
    explanation: 'Grouping by `email` and using `HAVING COUNT(email) > 1` filters out all single-occurrence entries, leaving only emails present more than once.',
  },
  {
    id: 183,
    title: 'Customers Who Never Order',
    difficulty: 'Easy',
    category: 'LEFT JOIN & Subqueries',
    description: `Write a solution to find all customers who never order anything.

Return the result table in any order.`,
    schemaDetails: [
      {
        tableName: 'Customers',
        columns: [
          { name: 'id', type: 'INT', isKey: true },
          { name: 'name', type: 'VARCHAR' },
        ],
        sampleData: [
          { id: 1, name: 'Joe' },
          { id: 2, name: 'Henry' },
          { id: 3, name: 'Sam' },
          { id: 4, name: 'Max' },
        ],
      },
      {
        tableName: 'Orders',
        columns: [
          { name: 'id', type: 'INT', isKey: true },
          { name: 'customerId', type: 'INT' },
        ],
        sampleData: [
          { id: 1, customerId: 3 },
          { id: 2, customerId: 1 },
        ],
      },
    ],
    initialQuery: `SELECT 
  c.name AS Customers
FROM Customers c
LEFT JOIN Orders o ON c.id = o.customerId
WHERE o.id IS NULL;`,
    expectedResult: [
      { Customers: 'Henry' },
      { Customers: 'Max' },
    ],
    solutionQuery: `SELECT c.name AS Customers FROM Customers c LEFT JOIN Orders o ON c.id = o.customerId WHERE o.id IS NULL;`,
    explanation: 'A `LEFT JOIN` preserves all customers. Customers with no matching order in `Orders` will have `NULL` for `o.id`. The predicate `WHERE o.id IS NULL` filters for exactly those customers.',
  },
  {
    id: 184,
    title: 'Department Highest Salary',
    difficulty: 'Medium',
    category: 'Window Functions & Subqueries',
    description: `Write a solution to find employees who have the highest salary in each of the departments.`,
    schemaDetails: [
      {
        tableName: 'Employee',
        columns: [
          { name: 'id', type: 'INT', isKey: true },
          { name: 'name', type: 'VARCHAR' },
          { name: 'salary', type: 'INT' },
          { name: 'departmentId', type: 'INT' },
        ],
        sampleData: [
          { id: 1, name: 'Joe', salary: 70000, departmentId: 1 },
          { id: 2, name: 'Jim', salary: 90000, departmentId: 1 },
          { id: 3, name: 'Henry', salary: 80000, departmentId: 2 },
          { id: 4, name: 'Sam', salary: 60000, departmentId: 2 },
          { id: 5, name: 'Max', salary: 90000, departmentId: 1 },
        ],
      },
      {
        tableName: 'Department',
        columns: [
          { name: 'id', type: 'INT', isKey: true },
          { name: 'name', type: 'VARCHAR' },
        ],
        sampleData: [
          { id: 1, name: 'IT' },
          { id: 2, name: 'Sales' },
        ],
      },
    ],
    initialQuery: `SELECT 
  d.name AS Department,
  e.name AS Employee,
  e.salary AS Salary
FROM Employee e
JOIN Department d ON e.departmentId = d.id
WHERE (e.departmentId, e.salary) IN (
  SELECT departmentId, MAX(salary)
  FROM Employee
  GROUP BY departmentId
);`,
    expectedResult: [
      { Department: 'IT', Employee: 'Jim', Salary: 90000 },
      { Department: 'IT', Employee: 'Max', Salary: 90000 },
      { Department: 'Sales', Employee: 'Henry', Salary: 80000 },
    ],
    solutionQuery: `SELECT d.name AS Department, e.name AS Employee, e.salary AS Salary FROM Employee e JOIN Department d ON e.departmentId = d.id WHERE (e.departmentId, e.salary) IN (SELECT departmentId, MAX(salary) FROM Employee GROUP BY departmentId);`,
    explanation: 'Grouping by `departmentId` calculates the maximum salary per department. Matching `(departmentId, salary)` against this tuple list returns all employees with maximum compensation even in case of ties.',
  },
  {
    id: 197,
    title: 'Rising Temperature',
    difficulty: 'Easy',
    category: 'Self JOINs & Date Arithmetic',
    description: `Write a solution to find all dates' \`id\` with higher temperatures compared to its previous dates (yesterday).

Return the result table in any order.`,
    schemaDetails: [
      {
        tableName: 'Weather',
        columns: [
          { name: 'id', type: 'INT', isKey: true },
          { name: 'recordDate', type: 'DATE' },
          { name: 'temperature', type: 'INT' },
        ],
        sampleData: [
          { id: 1, recordDate: '2015-01-01', temperature: 10 },
          { id: 2, recordDate: '2015-01-02', temperature: 25 },
          { id: 3, recordDate: '2015-01-03', temperature: 20 },
          { id: 4, recordDate: '2015-01-04', temperature: 30 },
        ],
      },
    ],
    initialQuery: `SELECT 
  w1.id
FROM Weather w1
JOIN Weather w2 ON w1.id = w2.id + 1
WHERE w1.temperature > w2.temperature;`,
    expectedResult: [
      { id: 2 },
      { id: 4 },
    ],
    solutionQuery: `SELECT w1.id FROM Weather w1 JOIN Weather w2 ON w1.id = w2.id + 1 WHERE w1.temperature > w2.temperature;`,
    explanation: 'Comparing each day with the previous day and filtering by `temperature > previous_temperature` yields the IDs of all rising temperature days.',
  },
];
