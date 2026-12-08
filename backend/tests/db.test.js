const mongoose = require('mongoose');
const db = require('./helpers/db');

beforeAll(db.connect);
afterEach(db.clear);
afterAll(db.close);

test('il database di test in memoria è raggiungibile', async () => {
  expect(mongoose.connection.readyState).toBe(1);
  await mongoose.connection.db.collection('prova').insertOne({ ok: true });
  const n = await mongoose.connection.db.collection('prova').countDocuments();
  expect(n).toBe(1);
});