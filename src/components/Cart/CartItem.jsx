import React from 'react';
import { useCart } from '../../context/CartContext';
import { Link } from 'react-router-dom';

function CartItem({ item }) {
  const { removeFromCart, decreaseQuantity, addToCart } = useCart();

  return (
    <div className="cart-item">
      <div className="cart-item-left">
        <Link to={`/products/${item.id}`}>
          <h4>{item.title}</h4>
        </Link>
        <p>{item.description}</p>
      </div>
      <div className="cart-item-right">
        <div className="qty-controls">
          <button onClick={() => decreaseQuantity(item.id)}>-</button>
          <span>{item.quantity}</span>
          <button onClick={() => addToCart({ id: item.id, title: item.title, price: item.price, description: item.description })}>+</button>
        </div>
        <p>${(item.price * item.quantity).toFixed(2)}</p>
        <button onClick={() => removeFromCart(item.id)} className="btn-remove">Видалити</button>
      </div>
    </div>
  );
}

export default CartItem;
