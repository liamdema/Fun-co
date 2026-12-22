require('dotenv').config();

const app = require('./app');
const connectDB = require('./config/db');

const PORT = process.env.PORT || 3000;

if (!process.env.JWT_SECRET) {
  console.error('Avvio non riuscito: manca JWT_SECRET nel file .env');
  process.exit(1);
}

connectDB(process.env.MONGODB_URI)
  .then(() => {
    app.listen(PORT, () => console.log(`API su http://localhost:${PORT}/api/v1`));
  })
  .catch((err) => {
    console.error('Avvio non riuscito:', err.message);
    process.exit(1);
  });