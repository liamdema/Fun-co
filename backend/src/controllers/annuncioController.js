const { creaAnnuncio } = require('../services/annuncioService');

async function crea(req, res, next) {
  try {
    const annuncio = await creaAnnuncio(req.body, req.utente.id);
    res.status(201).json(annuncio);
  } catch (err) {
    next(err);
  }
}

module.exports = { crea };