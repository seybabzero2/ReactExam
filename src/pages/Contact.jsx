import React, { useState } from 'react';
import './PageStyles.css';

function Contact() {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    setFormData({...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Повідомлення надіслано:', formData);
    setSubmitted(true);
    setFormData({ name: '', email: '', message: '' });
  };

  return (
    <div className="page-container fade-in">
      <h1 className="page-title slide-down">Контакти</h1>
      <p className="page-text fade-up">
        Маєте питання? Напишіть нам через форму нижче:
      </p>

      {submitted && <p className="success-msg fade-up delay-1">Ваше повідомлення надіслано!</p>}

      <form onSubmit={handleSubmit} className="contact-form fade-up delay-2">
        <label>
          Ім'я:
          <input type="text" name="name" value={formData.name} onChange={handleChange} required />
        </label>

        <label>
          Email:
          <input type="email" name="email" value={formData.email} onChange={handleChange} required />
        </label>

        <label>
          Повідомлення:
          <textarea name="message" value={formData.message} onChange={handleChange} required rows={4}></textarea>
        </label>

        <button type="submit" className="btn-primary hover-animate">Надіслати</button>
      </form>
    </div>
  );
}

export default Contact;
