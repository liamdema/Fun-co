const path = require('path');
const { spawnSync } = require('child_process');

const SERVER = path.join(__dirname, '../src/server.js');

test('senza JWT_SECRET il server non parte e spiega il motivo', () => {
  const esito = spawnSync(process.execPath, [SERVER], {
    env: { ...process.env, JWT_SECRET: '', MONGODB_URI: 'uri-non-valido' },
    encoding: 'utf8',
    timeout: 20000,
  });
  expect(esito.status).toBe(1);
  expect(esito.stderr).toContain('manca JWT_SECRET nel file .env');
});
