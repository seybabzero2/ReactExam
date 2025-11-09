import React from 'react';
import { Link } from 'react-router-dom';
import './PageStyles.css';

function Home() {
  return (
    <div className="page-container fade-in">
      <h1 className="page-title slide-down">Ласкаво просимо до нашого магазину!</h1>
      <p className="page-text fade-up">
        Тут ви знайдете найкращі товари: сумки, барсетки, саквояжі та багато іншого.
        Ми прагнемо забезпечити високу якість та стиль для кожного нашого клієнта.
      </p>
      <Link to="/products">
        <button className="btn-primary hover-animate">Переглянути товари</button>
      </Link>
    </div>
  );
}

export default Home;
