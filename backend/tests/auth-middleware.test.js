const express = require('express');
const jwt = require('jsonwebtoken');
const request = require('supertest');
const { tokenPer } = require('./helpers/auth');
const { richiediAuth, richiediRuolo } = require('../src/middleware/auth');
const { errorHandler } = require('../src/middleware/errorHandler');

const ID = '64b7f0c2a1b2c3d4e5f60718';

const app = express();
app.get('/protetta', richiediAuth, (req, res) => res.json(req.utente));
app.get('/admin', richiediAuth, richiediRuolo('Amministratore'), (req, res) => res.json({ ok: true }));
app.use(errorHandler);

describe('richiediAuth', () => {
  test('senza header Authorization risponde 401', async () => {
    const res = await request(app).get('/protetta');
    expect(res.status).toBe(401);
    expect(res.body).toEqual({ error: 'Accesso richiesto' });
  });

  test('con header senza "Bearer" risponde 401', async () => {
    const res = await request(app).get('/protetta').set('Authorization', tokenPer(ID));
    expect(res.status).toBe(401);
    expect(res.body).toEqual({ error: 'Accesso richiesto' });
  });

  test('con un token falso risponde 401', async () => {
    const res = await request(app).get('/protetta').set('Authorization', 'Bearer non-un-token');
    expect(res.status).toBe(401);
    expect(res.body).toEqual({ error: 'Accesso richiesto' });
  });

  test('con un token firmato da un altro segreto risponde 401', async () => {
    const falso = jwt.sign({ sub: ID, ruolo: 'Amico' }, 'altro-segreto');
    const res = await request(app).get('/protetta').set('Authorization', `Bearer ${falso}`);
    expect(res.status).toBe(401);
    expect(res.body).toEqual({ error: 'Accesso richiesto' });
  });

  test('con un token scaduto risponde 401', async () => {
    const scaduto = jwt.sign(
      { sub: ID, ruolo: 'Amico', exp: Math.floor(Date.now() / 1000) - 60 },
      process.env.JWT_SECRET,
    );
    const res = await request(app).get('/protetta').set('Authorization', `Bearer ${scaduto}`);
    expect(res.status).toBe(401);
    expect(res.body).toEqual({ error: 'Accesso richiesto' });
  });

  test('con un token valido passa e imposta req.utente = { id, ruolo }', async () => {
    const res = await request(app).get('/protetta').set('Authorization', `Bearer ${tokenPer(ID)}`);
    expect(res.status).toBe(200);
    expect(res.body).toEqual({ id: ID, ruolo: 'Amico' });
  });

  test('il token scade dopo un giorno', () => {
    const { iat, exp } = jwt.decode(tokenPer(ID));
    expect(exp - iat).toBe(24 * 60 * 60);
  });
});

describe('richiediRuolo', () => {
  test('un Amico su una rotta per Amministratore riceve 403', async () => {
    const res = await request(app).get('/admin').set('Authorization', `Bearer ${tokenPer(ID)}`);
    expect(res.status).toBe(403);
    expect(res.body).toEqual({ error: 'Operazione non consentita' });
  });

  test('un Amministratore su una rotta per Amministratore passa', async () => {
    const token = tokenPer(ID, 'Amministratore');
    const res = await request(app).get('/admin').set('Authorization', `Bearer ${token}`);
    expect(res.status).toBe(200);
    expect(res.body).toEqual({ ok: true });
  });
});
