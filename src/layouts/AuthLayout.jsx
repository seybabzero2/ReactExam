import React from 'react'
import './AuthLayout.css'
import { NavLink, Outlet } from 'react-router-dom'

function AuthLayout() {
	return (
		<>
			<div className="wrap">
				<h2>Адмінпанель</h2>
				<div className='nav'>
					{/* Використовуємо NavLink для стилізації активного посилання */}
					<NavLink to="/auth/login">Login</NavLink>
					<NavLink to="/auth/register">Register</NavLink>
				</div>
				
				{/* Тут буде відображатись або <Login />, або <Register /> */}
				<Outlet/>
			</div>
		</>
	)
}

export default AuthLayout