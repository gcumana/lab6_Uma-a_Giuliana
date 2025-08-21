import React, { useEffect, useState } from 'react';
import { getProducts } from '../services/productService';
import { createOrder } from '../services/orderService';
import { notifyOrder } from '../services/notificationService';

const API = process.env.REACT_APP_PRODUCTS_API;

const Products = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [cart, setCart] = useState([]);
  const [message, setMessage] = useState('');
  const [form, setForm] = useState({ name: '', description: '', price: '', stock: '' });
  const [creating, setCreating] = useState(false);

  useEffect(() => {
    getProducts().then(setProducts).finally(() => setLoading(false));
  }, []);

  const addToCart = (product) => {
    setCart(prev => {
      const found = prev.find(p => p._id === product._id);
      if (found) {
        return prev.map(p => p._id === product._id ? { ...p, quantity: p.quantity + 1 } : p);
      } else {
        return [...prev, { ...product, quantity: 1 }];
      }
    });
  };

  const removeFromCart = (productId) => {
    setCart(prev => prev.filter(p => p._id !== productId));
  };

  const handleOrder = async () => {
    try {
      const order = await createOrder(cart.map(({ _id, name, price, quantity }) => ({ productId: _id, name, price, quantity })));
      // Notificar
      const userId = localStorage.getItem('userId');
      const username = localStorage.getItem('username');
      const total = order.order ? order.order.totalAmount : 0;
      await notifyOrder(userId, username, total);
      setMessage('¡Pedido realizado y notificación enviada!');
      setCart([]);
    } catch (err) {
      setMessage(err.message || 'Error al crear pedido');
    }
  };

  const handleFormChange = e => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleCreateProduct = async e => {
    e.preventDefault();
    setCreating(true);
    setMessage('');
    try {
      const res = await fetch(API, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: form.name,
          description: form.description,
          price: Number(form.price),
          stock: Number(form.stock)
        })
      });
      if (!res.ok) throw new Error('Error al crear producto');
      const newProduct = await res.json();
      setProducts(prev => [...prev, newProduct]);
      setForm({ name: '', description: '', price: '', stock: '' });
      setMessage('Producto creado con éxito');
    } catch (err) {
      setMessage(err.message || 'Error al crear producto');
    } finally {
      setCreating(false);
    }
  };

  if (loading) return <p>Cargando productos...</p>;

  return (
    <div>
      <h2>Productos</h2>
      <form onSubmit={handleCreateProduct} style={{ marginBottom: 20 }}>
        <h3>Agregar producto</h3>
        <input name="name" placeholder="Nombre" value={form.name} onChange={handleFormChange} required />
        <input name="description" placeholder="Descripción" value={form.description} onChange={handleFormChange} />
        <input name="price" type="number" placeholder="Precio" value={form.price} onChange={handleFormChange} required />
        <input name="stock" type="number" placeholder="Stock" value={form.stock} onChange={handleFormChange} required />
        <button type="submit" disabled={creating}>Crear producto</button>
      </form>
      <ul>
        {products.map(p => (
          <li key={p._id}>
            {p.name} - ${p.price} (Stock: {p.stock})
            <button onClick={() => addToCart(p)} style={{ marginLeft: 10 }}>Agregar</button>
          </li>
        ))}
      </ul>
      <h3>Carrito</h3>
      {cart.length === 0 ? <p>Vacío</p> : (
        <ul>
          {cart.map(p => (
            <li key={p._id}>
              {p.name} x{p.quantity} <button onClick={() => removeFromCart(p._id)}>Quitar</button>
            </li>
          ))}
        </ul>
      )}
      <button onClick={handleOrder} disabled={cart.length === 0}>Realizar Pedido</button>
      {message && <p>{message}</p>}
    </div>
  );
};

export default Products;
