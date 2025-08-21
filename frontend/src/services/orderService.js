const API = process.env.REACT_APP_ORDERS_API;

export async function getOrders() {
  const token = localStorage.getItem('token');
  const userId = localStorage.getItem('userId');
  if (!token || !userId) return [];
  const res = await fetch(`${API}/${userId}`, {
    headers: { 'Authorization': `Bearer ${token}` }
  });
  if (!res.ok) throw new Error('Error al obtener pedidos');
  return res.json();
}

export async function createOrder(products) {
  const token = localStorage.getItem('token');
  const userId = localStorage.getItem('userId');
  const username = localStorage.getItem('username');
  if (!token || !userId || !username) throw new Error('No autenticado');
  const res = await fetch(API, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${token}`
    },
    body: JSON.stringify({ userId, username, products })
  });
  if (!res.ok) throw new Error('Error al crear pedido');
  return res.json();
}
