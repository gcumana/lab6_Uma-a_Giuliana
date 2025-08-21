import React, { useEffect, useState } from 'react';
import { getOrders } from '../services/orderService';

const Orders = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getOrders().then(setOrders).finally(() => setLoading(false));
  }, []);

  if (loading) return <p>Cargando pedidos...</p>;

  return (
    <div>
      <h2>Mis Pedidos</h2>
      <ul>
        {orders.map(o => (
          <li key={o._id}>
            {o.products.map(p => `${p.name} x${p.quantity}`).join(', ')} - Total: ${o.totalAmount}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Orders;
