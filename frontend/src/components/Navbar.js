import React from 'react';
import { Link } from 'react-router-dom';

const Navbar = () => (
	<nav style={{ padding: '1rem', background: '#eee' }}>
		<Link to="/" style={{ marginRight: 10 }}>Productos</Link>
		<Link to="/orders" style={{ marginRight: 10 }}>Mis Pedidos</Link>
		<Link to="/login" style={{ marginRight: 10 }}>Login</Link>
		<Link to="/register">Registro</Link>
	</nav>
);

export default Navbar;
