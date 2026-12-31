const { MongoClient } = require('mongodb');
const uri = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017';

async function main() {
  const client = new MongoClient(uri);
  try {
    await client.connect();
    const db = client.db('studentDB');
    const exists = await db.listCollections({ name: 'students' }).hasNext();
    if (!exists) await db.createCollection('students');
    const list = await db.listCollections().toArray();
    console.log('Database: studentDB');
    console.log('Collections:', list.map((c) => c.name));
  } finally {
    await client.close();
  }
}

main().catch((err) => console.error('Error:', err.message));
