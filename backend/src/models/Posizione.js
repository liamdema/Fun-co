const mongoose = require('mongoose');

const posizioneSchema = new mongoose.Schema(
  {
    luogoTestuale: {
      type: String,
      required: true,
      trim: true,
    },
    punto: {
      type: {
        type: String,
        enum: ['Point'],
        required: true,
        default: 'Point',
      },
      coordinates: {
        type: [Number],
        required: true,
        validate: {
          validator(coords) {
            if (!Array.isArray(coords) || coords.length !== 2) return false;
            const [lng, lat] = coords;
            if (typeof lng !== 'number' || typeof lat !== 'number') return false;
            if (!Number.isFinite(lng) || !Number.isFinite(lat)) return false;
            return lng >= -180 && lng <= 180 && lat >= -90 && lat <= 90;
          },
          message: 'Coordinate non valide',
        },
      },
    },
  },
  { _id: false }
);

module.exports = posizioneSchema;