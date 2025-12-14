import React from 'react';

const ProductCard = ({ product }) => {
  const handleAddToCart = () => {
    console.log(`Продукт з id: ${product.id} додано в кошик`);
  };

  return (
    <div className="product-card">
      <span className="category-badge">{product.category}</span>
      <h3>{product.title}</h3>
      <p className="description">{product.description}</p>
      <div className="price">{product.price} грн</div>
      <button className="add-btn" onClick={handleAddToCart}>
        Add to cart
      </button>
    </div>
  );
};

export default ProductCard;