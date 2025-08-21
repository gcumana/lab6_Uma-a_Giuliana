const API = process.env.REACT_APP_NOTIFICATIONS_API;

export async function notifyOrder(userId, username, total) {
  const res = await fetch(`${API}/order`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ userId, username, total })
  });
  if (!res.ok) throw new Error('Error al notificar');
  return res.json();
}
