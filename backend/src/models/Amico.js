const mongoose = require('mongoose');
const UtenteRegistrato = require('./UtenteRegistrato');
const { TIPI_ATTIVITA } = require('./tipoAttivita');

const amicoSchema = new mongoose.Schema({
  nome: { type: String, required: true, trim: true },
  interessi: {
    type: [{ type: String, enum: TIPI_ATTIVITA }],
    default: [],
    set: (valori) => [...new Set(valori)],
  },
  trustScore: { type: Number, default: 50, min: 0, max: 100 },
  sospeso: { type: Boolean, default: false },
});

module.exports = UtenteRegistrato.discriminator('Amico', amicoSchema);
