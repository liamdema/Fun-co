const authService = require('../services/authService');

function datiPubblici(amico) {
  return {
    id: amico.id,
    nome: amico.nome,
    email: amico.email,
    interessi: amico.interessi,
    trustScore: amico.trustScore,
  };
}

async function registrazione(req, res) {
  const { nome, email, password, interessi } = req.body ?? {};
  const amico = await authService.registra(nome, email, password, interessi);
  res.status(201).json(datiPubblici(amico));
}

async function login(req, res) {
  const { email, password } = req.body ?? {};
  res.json(await authService.login(email, password));
}

module.exports = { registrazione, login };
