const { Router } = require('express');
const authController = require('../controllers/authController');

const router = Router();

router.post('/registrazione', authController.registrazione);

module.exports = router;
