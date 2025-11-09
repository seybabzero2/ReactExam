import React, { useState } from 'react';
import ProductItem from "../components/ProductItem";
import { useProducts } from '../context/ProductContext';

function ProductList() {
    const { state } = useProducts();
    const [sortOrder, setSortOrder] = useState('asc');

    if (!state.products || state.products.length === 0) {
      return <h2>Немає товарів</h2>
    }

    // Копія масиву для сортування
    const sortedProducts = [...state.products].sort((a, b) => {
        if (sortOrder === 'asc') return a.price - b.price;
        else return b.price - a.price;
    });

    return (
        <>
            <h2>Products</h2>

            <div style={{ marginBottom: '16px' }}>
                <label>Сортувати за ціною: </label>
                <select value={sortOrder} onChange={(e) => setSortOrder(e.target.value)}>
                    <option value="asc">За зростанням</option>
                    <option value="desc">За спаданням</option>
                </select>
            </div>

            <div className="products-grid">
                {sortedProducts.map(item => (
                    <ProductItem key={item.id} productId={item.id} />
                ))}
            </div>
        </>
    );
}

export default ProductList;
