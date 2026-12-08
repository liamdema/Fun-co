const mongoose = require('mongoose');

async function connectDB(uri) {
  if (!uri) throw new Error('MONGODB_URI mancante: copia .env.example in .env');
  await mongoose.connect(uri);
  console.log('MongoDB connesso');
}

module.exports = connectDB;