import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';

function Register() {
	const [email, setEmail] = useState('');
	const [password, setPassword] = useState('');
	const [message, setMessage] = useState('');
	const navigate = useNavigate();

	const handleSubmit = (e) => {
		e.preventDefault();
		setMessage('');

		// 1. Базова валідація
		if (!email || !password) {
			setMessage('Email та пароль не можуть бути порожніми');
			return;
		}

		// (Можна додати валідацію email, але для ДЗ це не обов'язково)

		// 2. Отримуємо існуючих адмінів
		const admins = JSON.parse(localStorage.getItem('admins')) || [];

		// 3. Перевірка, чи адмін з таким email вже існує
		const existingAdmin = admins.find(admin => admin.email === email);
		if (existingAdmin) {
			setMessage('Адміністратор з таким email вже існує');
			return;
		}

		// 4. Додаємо нового адміна
		const newAdmins = [...admins, { email, password }];
		
		// 5. Зберігаємо оновлений список в LocalStorage
		localStorage.setItem('admins', JSON.stringify(newAdmins));

		setMessage('Реєстрація успішна! Тепер ви можете увійти.');
		
		// Очищуємо поля
		setEmail('');
		setPassword('');

		// (Опціонально) перенаправляємо на сторінку логіну через 2 секунди
		setTimeout(() => navigate('/auth/login'), 2000);
	};

	return (
		<div>
			<h3>Реєстрація нового адміністратора</h3>
			<form onSubmit={handleSubmit}>
				<div>
					<label>Email: </label>
					<input
						type="email"
						value={email}
						onChange={(e) => setEmail(e.target.value)}
					/>
				</div>
				<div>
					<label>Пароль: </label>
					<input
						type="password"
						value={password}
						onChange={(e) => setPassword(e.target.value)}
					/>
				</div>
				<button type="submit">Зареєструватися</button>
			</form>
			
			{/* Повідомлення про успіх або помилку */}
			{message && <p>{message}</p>}

			<div>
				<span>Already have an account? </span>
				<Link to="/auth/login">Login</Link>
			</div>
		</div>
	);
}

export default Register;