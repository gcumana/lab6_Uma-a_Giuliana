const API = process.env.REACT_APP_PRODUCTS_API;

export async function getProducts() {
  const res = await fetch(API);
  if (!res.ok) throw new Error('Error al obtener productos');
  return res.json();
}
