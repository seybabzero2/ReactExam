import React from 'react'
import {NavLink} from 'react-router-dom'
import { useCart } from '../context/CartContext';

function Header() {
	return (
		<>
			<nav>
				<ul>
					<li><NavLink to="/" end>Home</NavLink></li>
					<li><NavLink to="/about">About</NavLink></li>
					<li><NavLink to="/products">Products</NavLink></li>
					<li><NavLink to="/contact">Contact</NavLink></li>
					<li><NavLink to="/admin">Admin</NavLink></li>
					<li><NavLink to="/cart">Cart</NavLink></li>
				</ul>
			</nav>
		</>
	)
}

export default Header