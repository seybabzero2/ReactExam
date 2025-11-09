import React from 'react';
import { useCart } from '../context/CartContext';

function CartPage() {
  const { cartItems, removeFromCart, getCount } = useCart();

  if (cartItems.length === 0) return <h2>Корзина порожня</h2>;

  return (
    <div>
      <h2>Корзина ({getCount()} товарів)</h2>
      {cartItems.map((item) => (
        <div key={item.id}>
          <h3>{item.title}</h3>
          <p>Ціна: ${item.price}</p>
          <p>Кількість: {item.quantity}</p>
          <button onClick={() => removeFromCart(item.id)}>Видалити</button>
        </div>
      ))}
    </div>
  );
}

export default CartPage;
