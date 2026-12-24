const mongoose = require('mongoose');

const utenteRegistratoSchema = new mongoose.Schema(
  {
    email: { type: String, required: true, unique: true, lowercase: true, trim: true },
    passwordHash: { type: String, required: true },
  },
  { discriminatorKey: 'tipo', timestamps: true },
);

module.exports = mongoose.model('UtenteRegistrato', utenteRegistratoSchema);
