import React, { useState, useEffect } from 'react';
import { useProducts } from '../../context/ProductContext';

function ProductForm({ productToEdit, setProductToEdit }) {
  const [title, setTitle] = useState('');
  const [price, setPrice] = useState('');
  const [description, setDescription] = useState('');

  const { dispatch } = useProducts();
  useEffect(() => {
    if (productToEdit) {
      setTitle(productToEdit.title);
      setPrice(productToEdit.price);
      setDescription(productToEdit.description);
    } else {
      clearForm();
    }
  }, [productToEdit]);

  const clearForm = () => {
    setTitle('');
    setPrice('');
    setDescription('');
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title || !price || !description) {
      alert('Будь ласка, заповніть усі поля');
      return;
    }
    if (productToEdit) {
      const updatedProduct = {
        id: productToEdit.id,
        title,
        price: parseFloat(price),
        description
      };
      
      dispatch({
        type: 'EDIT_PRODUCT',
        payload: updatedProduct
      });

    } else {
      const newProduct = {
        title,
        price: parseFloat(price),
        description
      };

      dispatch({
        type: 'ADD_PRODUCT',
        payload: newProduct
      });
    }
    clearForm();
    setProductToEdit(null); 
  };
  const handleCancel = () => {
    clearForm();
    setProductToEdit(null);
  };

  return (
    <div className="form-container">
      <h3>{productToEdit ? 'Редагувати товар' : 'Додати новий товар'}</h3>
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label>Назва товару</label>
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />
        </div>
        <div className="form-group">
          <label>Ціна</label>
          <input
            type="number"
            value={price}
            onChange={(e) => setPrice(e.target.value)}
          />
        </div>
        <div className="form-group">
          <label>Опис</label>
          <textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          ></textarea>
        </div>
        <button type="submit" className="btn-add">
          {productToEdit ? 'Save changes' : 'Add product'}
        </button>

        {productToEdit && (
          <button type="button" className="btn-cancel" onClick={handleCancel}>
            Скасувати
          </button>
        )}
      </form>
    </div>
  );
}

export default ProductForm;