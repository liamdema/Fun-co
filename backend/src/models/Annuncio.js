const mongoose = require('mongoose');
const { TIPI_ATTIVITA } = require('./tipoAttivita');
const posizioneSchema = require('./Posizione');

const RICORRENZE = ['nessuna', 'settimanale', 'mensile'];

const annuncioSchema = new mongoose.Schema({
  tipoAttivita: {
    type: String,
    enum: TIPI_ATTIVITA,
    required: true,
  },
  dataOra: {
    type: Date,
    required: true,
    validate: {
      validator(valore) {
        if (!valore || !this.dataCreazione) return true;
        return valore > this.dataCreazione;
      },
      message: "La data dell'attività deve essere futura",
    },
  },
  durataMinuti: {
    type: Number,
    required: true,
    min: 2,
    validate: {
      validator: Number.isInteger,
      message: 'La durata deve essere un numero intero',
    },
  },
  dataCreazione: {
    type: Date,
    default: Date.now,
    required: true,
  },
  limitePersone: {
    type: Number,
    required: true,
    min: [1, 'Il limite di persone deve essere maggiore di 0'],
    validate: {
      validator: Number.isInteger,
      message: 'Il limite di persone deve essere un numero intero',
    },
  },
  ricorrenza: {
    type: String,
    enum: RICORRENZE,
    default: 'nessuna',
  },
  creatore: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Amico',
    required: true,
  },
  posizione: {
    type: posizioneSchema,
    required: true,
  },
});

annuncioSchema.index({ 'posizione.punto': '2dsphere' });

const Annuncio = mongoose.model('Annuncio', annuncioSchema);

module.exports = { Annuncio, RICORRENZE };