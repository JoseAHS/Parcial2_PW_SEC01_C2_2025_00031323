const cuentas = require('../data/cuentas');

// GET /cuentas  (si tiene queryParam en query -> delega a búsqueda)
function getCuentas(req, res) {
  const { queryParam } = req.query;
  if (queryParam !== undefined) {
    // reutilizamos la lógica de búsqueda
    return searchLogic(queryParam, res);
  }
  res.json({
    count: cuentas.length,
    data: cuentas
  });
}

// GET /cuenta/:id
function getCuentaById(req, res) {
  const id = req.params.id;
  const account = cuentas.find(c => String(c.id) === String(id));
  if (account) {
    res.json({ finded: true, account });
  } else {
    res.json({ finded: false, account: null });
  }
}

// GET /cuentas/search?queryParam=valor  (alternativa explícita)
function searchCuentas(req, res) {
  const { queryParam } = req.query;
  if (!queryParam) {
    return res.status(400).json({ error: 'Falta queryParam' });
  }
  return searchLogic(queryParam, res);
}

// Lógica compartida de búsqueda por id, nombre o género (gender)
function searchLogic(queryParam, res) {
  const q = String(queryParam).toLowerCase();

  // Buscar por id exacto
  const byId = cuentas.find(c => String(c.id) === q);

  if (byId) {
    return res.json({ finded: true, account: byId });
  }

  // Buscar por nombre exacto o parcial
  const byName = cuentas.filter(c => c.name.toLowerCase().includes(q));

  if (byName.length === 1) {
    return res.json({ finded: true, account: byName[0] });
  } else if (byName.length > 1) {
    return res.json({ finded: true, data: byName });
  }

  // Buscar por gender (ejemplo: male, female, non-binary)
  const byGender = cuentas.filter(c => String(c.gender).toLowerCase() === q);
  if (byGender.length === 1) {
    return res.json({ finded: true, account: byGender[0] });
  } else if (byGender.length > 1) {
    return res.json({ finded: true, data: byGender });
  }

  // No encontrado
  return res.json({ finded: false });
}

// GET /cuentasBalance
function cuentasBalance(req, res) {
  const activeAccounts = cuentas.filter(c => c.isActive === true);
  if (activeAccounts.length === 0) {
    return res.json({ status: false, accountBalance: 0 });
  }
  const total = activeAccounts.reduce((acc, cur) => acc + Number(cur.balance), 0);
  return res.json({ status: true, accountBalance: total });
}

module.exports = { getCuentas, getCuentaById, searchCuentas, cuentasBalance };
