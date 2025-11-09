import React from 'react';
import { Link } from 'react-router-dom';
import { useProducts } from '../context/ProductContext';
import { useCart } from '../context/CartContext';

function ProductItem(props) {
  const { productId } = props;
  const { state } = useProducts();
  const { addToCart } = useCart();

  const product = state.products.find((p) => p.id === productId);

  if (!product) {
    return null;
  }

  const { id, title, price } = product;

  const handleAdd = (e) => {
    e.preventDefault(); 
    addToCart({ id, title, price, description: product.description });
  };

  return (
    <div className="product-card-wrapper">
      <Link to={`/products/${id}`} className="product-card-link">
        <div className="product-card">
          <p>id: {id}</p>
          <h2>{title}</h2>
          <h3>${price}</h3>
        </div>
      </Link>
      <div style={{ marginTop: 8 }}>
        <button onClick={handleAdd} className="btn-add-to-cart">
          Додати в корзину
        </button>
      </div>
    </div>
  );
}

export default ProductItem;
