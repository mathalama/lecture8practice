const { MongoClient } = require('mongodb');

const uri = 'mongodb+srv://mathalama:<db_password>@testcluster.pkclxf4.mongodb.net/?appName=testCluster';
const client = new MongoClient(uri);

async function start() {
  try {
    await client.connect();
    console.log('Connected to MongoDB');
  } catch (err) {
    console.error('Error connecting to MongoDB:', err);
  }
}

start();
