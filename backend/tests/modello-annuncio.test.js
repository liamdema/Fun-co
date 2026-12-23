const mongoose = require('mongoose');
const db = require('./helpers/db');
const { Annuncio } = require('../src/models/Annuncio');
const { annuncioPubblico } = require('../src/services/annuncioService');

beforeAll(db.connect);
afterEach(db.clear);
afterAll(db.close);

function datiValidi(sovrascrivi = {}) {
  return {
    tipoAttivita: 'sport',
    dataOra: new Date(Date.now() + 24 * 60 * 60 * 1000),
    durataMinuti: 90,
    limitePersone: 10,
    creatore: new mongoose.Types.ObjectId(),
    posizione: {
      luogoTestuale: 'Povo',
      punto: {
        type: 'Point',
        coordinates: [11.152, 46.066],
      },
    },
    ...sovrascrivi,
  };
}

test('salva un annuncio valido con ricorrenza nessuna e dataCreazione impostata', async () => {
  const salvato = await Annuncio.create(datiValidi());

  expect(salvato._id).toBeDefined();
  expect(salvato.ricorrenza).toBe('nessuna');
  expect(salvato.dataCreazione).toBeInstanceOf(Date);
});

test('rifiuta limitePersone uguale a 0 (OCL limitePositivo)', async () => {
  await expect(Annuncio.create(datiValidi({ limitePersone: 0 }))).rejects.toMatchObject({
    name: 'ValidationError',
    errors: { limitePersone: expect.anything() },
  });
});

test('rifiuta dataOra precedente a dataCreazione (OCL dataValida)', async () => {
  const creazione = new Date();
  const dataPassata = new Date(creazione.getTime() - 60 * 1000);

  await expect(
    Annuncio.create(datiValidi({ dataCreazione: creazione, dataOra: dataPassata }))
  ).rejects.toMatchObject({
    name: 'ValidationError',
    errors: { dataOra: expect.anything() },
  });
});

test('rifiuta tipoAttivita fuori da TIPI_ATTIVITA', async () => {
  await expect(Annuncio.create(datiValidi({ tipoAttivita: 'cucina' }))).rejects.toMatchObject({
    name: 'ValidationError',
    errors: { tipoAttivita: expect.anything() },
  });
});

test('rifiuta coordinate fuori dal range valido', async () => {
  await expect(
    Annuncio.create(
      datiValidi({
        posizione: {
          luogoTestuale: 'Povo',
          punto: { type: 'Point', coordinates: [11.152, 95] },
        },
      })
    )
  ).rejects.toMatchObject({
    name: 'ValidationError',
  });
});

test('annuncioPubblico restituisce esattamente le chiavi di A7 con lat e lng corretti', async () => {
  const salvato = await Annuncio.create(datiValidi());
  const pubblico = annuncioPubblico(salvato);

  expect(Object.keys(pubblico).sort()).toEqual(
    [
      'dataOra',
      'durataMinuti',
      'id',
      'limitePersone',
      'posizione',
      'postiLiberi',
      'ricorrenza',
      'tipoAttivita',
    ].sort()
  );
  expect(Object.keys(pubblico.posizione).sort()).toEqual(['lat', 'lng', 'luogoTestuale']);
  expect(pubblico).toEqual({
    id: salvato._id.toString(),
    tipoAttivita: 'sport',
    dataOra: salvato.dataOra.toISOString(),
    durataMinuti: 90,
    limitePersone: 10,
    postiLiberi: 10,
    ricorrenza: 'nessuna',
    posizione: {
      luogoTestuale: 'Povo',
      lat: 46.066,
      lng: 11.152,
    },
  });
  expect(pubblico).not.toHaveProperty('_id');
  expect(pubblico).not.toHaveProperty('__v');
  expect(pubblico).not.toHaveProperty('creatore');
});


