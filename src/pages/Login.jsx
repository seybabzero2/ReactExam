import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'

function Login() {
	const [email, setEmail] = useState('');
	const [password, setPassword] = useState('');
	const [message, setMessage] = useState('');
	const navigate = useNavigate();

	const handleSubmit = (e) => {
		e.preventDefault();
		setMessage('');
		if (!email || !password) {
			setMessage('Будь ласка, введіть email та пароль');
			return;
		}
		const admins = JSON.parse(localStorage.getItem('admins')) || [];
		const admin = admins.find(a => a.email === email);

		if (!admin) {
			setMessage('Адміністратора з таким email не знайдено');
			return;
		}
		if (admin.password !== password) {
			setMessage('Неправильний пароль');
			return;
		}
		setMessage('Вхід успішний! Перенаправлення...');
		localStorage.setItem('currentAdmin', JSON.stringify(admin)); 
		setEmail('');
		setPassword('');
		setTimeout(() => navigate('/admin'), 1500);

	}

	return (
		<>
			<h2>Login</h2>
			<form onSubmit={handleSubmit}>
				<div>
					<label htmlFor="email">Email</label>
					<input
						type="text"
						name='email'
						id='email'
						value={email} // Додано
						onChange={(e) => setEmail(e.target.value)} // Додано
					/>
				</div>
				<div>
					<label htmlFor="password">Password</label>
					<input
						type="password"
						name='password'
						id='password'
						value={password} // Додано
						onChange={(e) => setPassword(e.target.value)} // Додано
					/>
				</div>
				<div>
					<button type='submit'>Login</button>
				</div>
				
				{/* Повідомлення про помилку або успіх */}
				{message && <p>{message}</p>}

				<div>
					<span>No account? </span>
					<Link to="/auth/register">Register</Link>
				</div>
			</form>
		</>
	)
}

export default Login