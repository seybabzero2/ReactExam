import React, { useState } from 'react'; // 1. Імпортуємо useState
import ProductForm from '../components/admin/ProductForm';
import ProductTable from '../components/admin/ProductTable';
import '../styles/admin.css';
import { Link } from 'react-router-dom';

function AdminPage() {
  const [productToEdit, setProductToEdit] = useState(null);

  return (
    <div className="admin-container">
      <nav className="admin-nav">
        <h1>Адмін-панель</h1>
        <div>
          <Link to="/">Повернутись на сайт</Link>
          <button 
            onClick={() => {
              localStorage.removeItem('currentAdmin');
              window.location.href = '/auth/login';
            }}
          >
            Вийти
          </button>
        </div>
      </nav>

      <div className="admin-content">
        <ProductForm 
          productToEdit={productToEdit} 
          setProductToEdit={setProductToEdit} 
        /> 
        
        <ProductTable 
          setProductToEdit={setProductToEdit} 
        />
      </div>
    </div>
  );
}

export default AdminPage;