const express = require('express');
const { richiediAuth, richiediRuolo } = require('../middleware/auth');
const { crea } = require('../controllers/annuncioController');

const router = express.Router();

router.post('/', richiediAuth, richiediRuolo('Amico'), crea);

module.exports = router;