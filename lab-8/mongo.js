const { MongoClient } = require('mongodb');
const client = new MongoClient(process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017', {
  serverSelectionTimeoutMS: 5000
});

const samples = [
  {
    item_id: "A001",
    name: "Classic Leather Backpack",
    description: "Durable leather backpack with multiple compartments, perfect for daily commute or light travel.",
    tags: ["leather", "backpack", "travel", "work"],
    price: 120.00,
    in_stock: true
  },
  {
    item_id: "A002",
    name: "Ergonomic Office Chair",
    description: "Adjustable office chair with lumbar support and breathable mesh, ideal for long working hours.",
    tags: ["office", "chair", "ergonomic", "comfort"],
    price: 280.00,
    in_stock: false
  },
  {
    item_id: "A003",
    name: "Durable Cotton T-Shirt",
    description: "A soft and durable t-shirt made from 100% organic cotton. Eco-friendly and comfortable.",
    tags: ["cotton", "tshirt", "organic", "eco-friendly"],
    price: 25.00,
    in_stock: true
  }
];

async function main() {
  await client.connect();
  const collection = client.db('fsad_lab_8').collection('catalog');
  // Reuse the sample rows on subsequent runs without dropping any collection.
  for (const item of samples) {
    await collection.updateOne({ item_id: item.item_id }, { $setOnInsert: item }, { upsert: true });
  }

  await collection.createIndex({ name: 'text', description: 'text', tags: 'text' });
  const matches = await collection.aggregate([
    { $match: { $text: { $search: 'durable backpack' } } },
    { $project: { _id: 0, name: 1, price: 1, score: { $meta: 'textScore' } } },
    { $sort: { score: -1 } }
  ]).toArray();
  console.log('Text search for durable backpack');
  console.table(matches);
}

main().catch(error => {
  console.error('MongoDB error:', error.message);
  console.error('Start MongoDB on port 27017 or set MONGODB_URI, then run npm start again.');
  process.exitCode = 1;
}).finally(() => client.close());
