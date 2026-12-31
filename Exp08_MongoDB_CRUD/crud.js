const { MongoClient } = require('mongodb');
const uri = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017';

async function main() {
  const client = new MongoClient(uri);
  try {
    await client.connect();
    const students = client.db('studentDB').collection('students');
    await students.deleteMany({}); // fresh start on every run

    const inserted = await students.insertMany([
      { name: 'Aman', age: 19, course: 'CSE' },
      { name: 'Riya', age: 21, course: 'IT' },
      { name: 'Karan', age: 22, course: 'ECE' },
      { name: 'Neha', age: 20, course: 'CSE' },
      { name: 'Vikas', age: 23, course: 'ME' },
    ]);
    console.log('Inserted:', inserted.insertedCount);

    console.log('Older than 20:', await students.find({ age: { $gt: 20 } }).toArray());

    await students.updateOne({ name: 'Aman' }, { $set: { age: 20 } });
    console.log('Updated:', await students.findOne({ name: 'Aman' }));

    const deleted = await students.deleteOne({ name: 'Vikas' });
    console.log('Deleted:', deleted.deletedCount);

    console.log('Final:', await students.find().toArray());
  } finally {
    await client.close();
  }
}

main().catch((err) => console.error('Error:', err.message));
