import React from 'react';
import ProductCard from './ProductCard.jsx';

const ProductList = ({ products }) => {
  if (products.length === 0) {
    return <p className="no-products">Товарів не знайдено.</p>;
  }

  return (
    <div>
      <h2>Каталог</h2>
      <div className="product-list">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
};

export default ProductList;