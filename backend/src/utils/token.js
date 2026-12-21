const jwt = require('jsonwebtoken');

const DURATA = '1d';

function creaToken({ id, ruolo }) {
  return jwt.sign({ sub: String(id), ruolo }, process.env.JWT_SECRET, { expiresIn: DURATA });
}

function verificaToken(token) {
  const { sub, ruolo } = jwt.verify(token, process.env.JWT_SECRET);
  return { id: sub, ruolo };
}

module.exports = { creaToken, verificaToken };
