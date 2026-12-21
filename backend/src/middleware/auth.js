const { verificaToken } = require('../utils/token');

function richiediAuth(req, res, next) {
  const header = req.headers.authorization || '';
  const token = header.startsWith('Bearer ') ? header.slice(7) : null;

  if (!token) {
    return res.status(401).json({ error: 'Accesso richiesto' });
  }

  try {
    req.utente = verificaToken(token);
    next();
  } catch {
    return res.status(401).json({ error: 'Accesso richiesto' });
  }
}

function richiediRuolo(...ruoli) {
  return (req, res, next) => {
    if (!req.utente) {
      return res.status(401).json({ error: 'Accesso richiesto' });
    }
    if (!ruoli.includes(req.utente.ruolo)) {
      return res.status(403).json({ error: 'Operazione non consentita' });
    }
    next();
  };
}

module.exports = { richiediAuth, richiediRuolo };
