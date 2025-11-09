import React from 'react';
import { useProducts } from '../../context/ProductContext';

function ProductTable({ setProductToEdit }) { 
  const { state, dispatch } = useProducts();
  const { products } = state;

  const handleDelete = (id) => {
    if (window.confirm('Ви впевнені, що хочете видалити цей товар?')) {
      dispatch({
        type: 'DELETE_PRODUCT',
        payload: { id }
      });
    }
  };

  if (products.length === 0) {
    return <p>Немає товарів</p>;
  }

  return (
    <div className="table-container">
      <h3>Список товарів</h3>
      <table>
        <thead>
          <tr>
            <th>ID</th>
            <th>Назва</th>
            <th>Ціна</th>
            <th>Опис</th>
            <th>Дії</th>
          </tr>
        </thead>
        <tbody>
          {products.map((product) => (
            <tr key={product.id}>
              <td>{product.id}</td>
              <td>{product.title}</td>
              <td>${product.price}</td>
              <td>{product.description}</td>
              <td>
                <div className="action-buttons">
                  <button 
                    className="btn-edit"
                    onClick={() => setProductToEdit(product)}
                  >
                    Edit
                  </button>
                  <button 
                    className="btn-delete"
                    onClick={() => handleDelete(product.id)}
                  >
                    Delete
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table> 
    </div>
  );
}

export default ProductTable;