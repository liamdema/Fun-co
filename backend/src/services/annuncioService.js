const { Annuncio } = require('../models/Annuncio');

function erroreHttp(status, message) {
  const err = new Error(message);
  err.status = status;
  return err;
}

function annuncioPubblico(annuncio) {
  const [lng, lat] = annuncio.posizione.punto.coordinates;
  return {
    id: annuncio._id.toString(),
    tipoAttivita: annuncio.tipoAttivita,
    dataOra: new Date(annuncio.dataOra).toISOString(),
    durataMinuti: annuncio.durataMinuti,
    limitePersone: annuncio.limitePersone,
    postiLiberi: annuncio.limitePersone,
    ricorrenza: annuncio.ricorrenza,
    posizione: {
      luogoTestuale: annuncio.posizione.luogoTestuale,
      lat,
      lng,
    },
  };
}

async function creaAnnuncio(dati, creatoreId) {
  if (!dati || typeof dati !== 'object') {
    throw erroreHttp(400, 'Dati annuncio mancanti');
  }

  const { posizione } = dati;
  if (!posizione || typeof posizione !== 'object') {
    throw erroreHttp(400, 'Posizione obbligatoria');
  }

  const { luogoTestuale, lat, lng } = posizione;
  if (typeof luogoTestuale !== 'string' || !luogoTestuale.trim()) {
    throw erroreHttp(400, 'Il luogo è obbligatorio');
  }
  if (
    typeof lat !== 'number' ||
    typeof lng !== 'number' ||
    !Number.isFinite(lat) ||
    !Number.isFinite(lng)
  ) {
    throw erroreHttp(400, 'Coordinate non valide');
  }

  const dataOra = dati.dataOra ? new Date(dati.dataOra) : null;
  if (!dataOra || Number.isNaN(dataOra.getTime())) {
    throw erroreHttp(400, "Data e ora dell'attività non valide");
  }

  try {
    const annuncio = await Annuncio.create({
      tipoAttivita: dati.tipoAttivita,
      dataOra,
      durataMinuti: dati.durataMinuti,
      limitePersone: dati.limitePersone,
      ...(dati.ricorrenza !== undefined && { ricorrenza: dati.ricorrenza }),
      creatore: creatoreId,
      posizione: {
        luogoTestuale,
        punto: {
          type: 'Point',
          coordinates: [lng, lat],
        },
      },
    });
    return annuncioPubblico(annuncio);
  } catch (err) {
    if (err.name === 'ValidationError') {
      const primo = Object.values(err.errors)[0];
      throw erroreHttp(400, primo ? primo.message : 'Dati annuncio non validi');
    }
    throw err;
  }
}

module.exports = { annuncioPubblico, creaAnnuncio };