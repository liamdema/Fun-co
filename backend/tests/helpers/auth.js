process.env.JWT_SECRET = process.env.JWT_SECRET || 'segreto-solo-per-i-test';

const { creaToken } = require('../../src/utils/token');

function tokenPer(id, ruolo = 'Amico') {
  return creaToken({ id, ruolo });
}

module.exports = { tokenPer };
