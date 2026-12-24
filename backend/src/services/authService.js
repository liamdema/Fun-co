const bcrypt = require('bcryptjs');
const UtenteRegistrato = require('../models/UtenteRegistrato');
const Amico = require('../models/Amico');
const { TIPI_ATTIVITA } = require('../models/tipoAttivita');

const COSTO_HASH = 10;
const FORMATO_EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function errore(status, message) {
  return Object.assign(new Error(message), { status });
}

function testo(valore) {
  return typeof valore === 'string' ? valore.trim() : '';
}

function valida(nome, email, password, interessi) {
  if (!testo(nome)) throw errore(400, 'Il nome è obbligatorio');
  if (!testo(email)) throw errore(400, "L'email è obbligatoria");
  if (!FORMATO_EMAIL.test(testo(email))) throw errore(400, "Il formato dell'email non è valido");
  if (typeof password !== 'string' || password === '') {
    throw errore(400, 'La password è obbligatoria');
  }
  if (!Array.isArray(interessi) || interessi.some((i) => !TIPI_ATTIVITA.includes(i))) {
    throw errore(400, 'Gli interessi devono essere tipi di attività validi');
  }
}

async function registra(nome, email, password, interessi = []) {
  valida(nome, email, password, interessi);
  const emailNormalizzata = testo(email).toLowerCase();

  if (await UtenteRegistrato.exists({ email: emailNormalizzata })) {
    throw errore(409, 'Email già registrata');
  }

  try {
    return await Amico.create({
      nome: testo(nome),
      email: emailNormalizzata,
      passwordHash: await bcrypt.hash(password, COSTO_HASH),
      interessi,
    });
  } catch (err) {
    if (err.code === 11000) throw errore(409, 'Email già registrata');
    throw err;
  }
}

module.exports = { registra };
