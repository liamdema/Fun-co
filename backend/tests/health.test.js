const request = require('supertest');
const app = require('../src/app');

describe('GET /api/v1/health', () => {
  test('risponde 200 con status ok', async () => {
    const res = await request(app).get('/api/v1/health');
    expect(res.status).toBe(200);
    expect(res.body).toEqual({ status: 'ok' });
  });

  test('una rotta inesistente risponde 404 in JSON', async () => {
    const res = await request(app).get('/api/v1/non-esiste');
    expect(res.status).toBe(404);
    expect(res.body).toHaveProperty('error');
  });
});