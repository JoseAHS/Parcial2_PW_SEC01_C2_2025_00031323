const express = require('express');
const router = express.Router();
const { getCuentas, getCuentaById, searchCuentas, cuentasBalance } = require('../controllers/cuentas.controller');

// GET /cuentas  (puede recibir ?queryParam=valor)
router.get('/cuentas', getCuentas);

// GET /cuenta/:id
router.get('/cuenta/:id', getCuentaById);

// Endpoint separado para búsqueda (si prefiere)
router.get('/cuentas/search', searchCuentas);

// GET /cuentasBalance
router.get('/cuentasBalance', cuentasBalance);

module.exports = router;
