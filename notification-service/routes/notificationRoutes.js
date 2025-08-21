const express = require('express');
const router = express.Router();

// Simular una notificacion
router.post('/order', (req, res) => {
  const { userId, username, total } = req.body;
  console.log(`Notificación: Usuario ${username} (${userId}) - Hizo un pedido de: $${total}`);
  res.json({ message: 'Notificación enviada (simulada)' });
});

module.exports = router;