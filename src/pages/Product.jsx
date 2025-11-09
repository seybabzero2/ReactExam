import React from 'react';
import { useParams } from 'react-router-dom';
import { useProducts } from '../context/ProductContext';

function Product() {
    const { id } = useParams();
    const { state } = useProducts();  
    const product = state.products.find((p) => p.id === parseInt(id, 10));

    if (!product) {
        return <div>Product not found</div>;
    }

    const { title, price, description } = product;

    return (
        <>
            <h2>{title}</h2>
            <p>Ціна: ${price}</p>
            <p>{description}</p>
        </>
    );
}

export default Product;
