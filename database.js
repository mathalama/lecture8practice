const { MongoClient } = require('mongodb');

const uri = 'mongodb+srv://mathalama:<bEyK3Zo6Ztnx4rH6>@testcluster.pkclxf4.mongodb.net/?appName=testCluster';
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
