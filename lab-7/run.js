const { MongoClient } = require('mongodb');
const client = new MongoClient(process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017', {
  serverSelectionTimeoutMS: 5000
});

const samples = [
  {
    employee_id: 101, name: "Sonia Rao", department: "Engineering", salary: 95000,
    hire_date: new Date("2023-01-15"), performance_score: 4.5, status: "Active"
  },
  {
    employee_id: 102, name: "Rajesh Kumar", department: "HR", salary: 68000,
    hire_date: new Date("2024-03-22"), performance_score: 4.1, status: "Active"
  },
  {
    employee_id: 103, name: "Arjun Singh", department: "Engineering", salary: 120000,
    hire_date: new Date("2022-06-01"), performance_score: 4.8, status: "Active"
  },
  {
    employee_id: 104, name: "Priya Mehta", department: "Sales", salary: 85000,
    hire_date: new Date("2023-11-10"), performance_score: 4.2, status: "Active"
  },
  {
    employee_id: 105, name: "Vikram Reddy", department: "Sales", salary: 85000,
    hire_date: new Date("2024-08-01"), status: "On Leave"
  }
];

async function main() {
  await client.connect();
  const collection = client.db('fsad_lab_7').collection('employees');
  // Reuse the sample rows on subsequent runs without dropping any collection.
  for (const item of samples) {
    await collection.updateOne({ employee_id: item.employee_id }, { $setOnInsert: item }, { upsert: true });
  }

  const examples = [
    ['Salary over 90000 and up to 120000', { salary: { $gt: 90000, $lte: 120000 } }],
    ['HR or Sales', { department: { $in: ['HR', 'Sales'] } }],
    ['Not on leave', { status: { $ne: 'On Leave' } }],
    ['Engineering with a score of 4.5 or above', { department: 'Engineering', performance_score: { $gte: 4.5 } }],
    ['HR or salary over 100000', { $or: [{ department: 'HR' }, { salary: { $gt: 100000 } }] }],
    ['Active Engineering or Sales hires before 2024', {
      status: 'Active', department: { $in: ['Engineering', 'Sales'] }, hire_date: { $lt: new Date('2024-01-01') }
    }]
  ];

  for (const [title, filter] of examples) {
    const rows = await collection.find(filter, { projection: { _id: 0 } }).sort({ employee_id: 1 }).toArray();
    console.log(title);
    console.table(rows);
  }
}

main().catch(error => {
  console.error('MongoDB error:', error.message);
  console.error('Start MongoDB on port 27017 or set MONGODB_URI, then run npm start again.');
  process.exitCode = 1;
}).finally(() => client.close());
