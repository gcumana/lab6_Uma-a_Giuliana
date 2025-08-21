const express = require('express');
const router = express.Router();
const Order = require('../model/Order');

// Crear orden
router.post('/', async (req, res) => {
  try {
    const { userId, username, products} = req.body;
    let totalAmount  = 0;
    products.forEach(p => totalAmount  += p.price * p.quantity);
    const newOrder = new Order({ userId, username, products, totalAmount });
    await newOrder.save();
    res.status(200).json({ message: 'Pedido Creado', order: newOrder });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

//Obtener pedidos por usuario
router.get('/:userId', async (req, res) => {
  try {
    const orders = await Order.find({ userId: req.params.userId });
    res.status(200).json(orders);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;