import React from 'react';
import './PageStyles.css';

function About() {
  return (
    <div className="page-container fade-in">
      <h1 className="page-title slide-down">Про нас</h1>
      <p className="page-text fade-up">
        Ми – невеликий український магазин, який спеціалізується на якісних аксесуарах.
        Наша мета – зробити покупку приємною та безпечною для кожного клієнта.
      </p>
      <p className="page-text fade-up delay-1">
        Ми працюємо тільки з перевіреними постачальниками та гарантуємо якість кожного товару.
      </p>
    </div>
  );
}

export default About;
