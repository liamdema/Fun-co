const mongoose = require('mongoose');
const request = require('supertest');
const app = require('../src/app');
const db = require('./helpers/db');
const { tokenPer } = require('./helpers/auth');
const { Annuncio } = require('../src/models/Annuncio');

beforeAll(db.connect);
afterEach(db.clear);
afterAll(db.close);

function payloadValido(sovrascrivi = {}) {
  return {
    tipoAttivita: 'sport',
    dataOra: new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString(),
    durataMinuti: 90,
    limitePersone: 10,
    ricorrenza: 'nessuna',
    posizione: {
      luogoTestuale: 'Povo',
      lat: 46.066,
      lng: 11.152,
    },
    ...sovrascrivi,
  };
}

test('POST /api/v1/annunci crea un annuncio con token Amico e restituisce 201', async () => {
  const creatoreId = new mongoose.Types.ObjectId().toString();
  const token = tokenPer(creatoreId, 'Amico');
  const dati = payloadValido();

  const res = await request(app)
    .post('/api/v1/annunci')
    .set('Authorization', `Bearer ${token}`)
    .send(dati);

  expect(res.status).toBe(201);
  expect(res.body).toEqual({
    id: expect.any(String),
    tipoAttivita: 'sport',
    dataOra: dati.dataOra,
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
  expect(res.body).not.toHaveProperty('_id');
  expect(res.body).not.toHaveProperty('creatore');

  const salvato = await Annuncio.findById(res.body.id);
  expect(salvato).not.toBeNull();
  expect(salvato.creatore.toString()).toBe(creatoreId);
  expect(salvato.posizione.punto.coordinates).toEqual([11.152, 46.066]);
});

test('POST /api/v1/annunci senza token risponde 401', async () => {
  const res = await request(app).post('/api/v1/annunci').send(payloadValido());

  expect(res.status).toBe(401);
  expect(res.body).toEqual({ error: 'Accesso richiesto' });
});

test('POST /api/v1/annunci con ruolo diverso da Amico risponde 403', async () => {
  const token = tokenPer(new mongoose.Types.ObjectId().toString(), 'Organizzazione');

  const res = await request(app)
    .post('/api/v1/annunci')
    .set('Authorization', `Bearer ${token}`)
    .send(payloadValido());

  expect(res.status).toBe(403);
  expect(res.body).toEqual({ error: 'Operazione non consentita' });
});

test('POST /api/v1/annunci rifiuta dataOra nel passato con 400', async () => {
  const token = tokenPer(new mongoose.Types.ObjectId().toString(), 'Amico');
  const dataPassata = new Date(Date.now() - 60 * 60 * 1000).toISOString();

  const res = await request(app)
    .post('/api/v1/annunci')
    .set('Authorization', `Bearer ${token}`)
    .send(payloadValido({ dataOra: dataPassata }));

  expect(res.status).toBe(400);
  expect(res.body.error).toBeDefined();
  expect(await Annuncio.countDocuments()).toBe(0);
});

test('POST /api/v1/annunci rifiuta limitePersone uguale a 0 con 400', async () => {
  const token = tokenPer(new mongoose.Types.ObjectId().toString(), 'Amico');

  const res = await request(app)
    .post('/api/v1/annunci')
    .set('Authorization', `Bearer ${token}`)
    .send(payloadValido({ limitePersone: 0 }));

  expect(res.status).toBe(400);
  expect(res.body.error).toBeDefined();
});

test('POST /api/v1/annunci rifiuta tipoAttivita non valido con 400', async () => {
  const token = tokenPer(new mongoose.Types.ObjectId().toString(), 'Amico');

  const res = await request(app)
    .post('/api/v1/annunci')
    .set('Authorization', `Bearer ${token}`)
    .send(payloadValido({ tipoAttivita: 'cucina' }));

  expect(res.status).toBe(400);
  expect(res.body.error).toBeDefined();
});

test('POST /api/v1/annunci rifiuta coordinate fuori range con 400', async () => {
  const token = tokenPer(new mongoose.Types.ObjectId().toString(), 'Amico');

  const res = await request(app)
    .post('/api/v1/annunci')
    .set('Authorization', `Bearer ${token}`)
    .send(
      payloadValido({
        posizione: { luogoTestuale: 'Povo', lat: 95, lng: 11.152 },
      })
    );

  expect(res.status).toBe(400);
  expect(res.body.error).toBeDefined();
});