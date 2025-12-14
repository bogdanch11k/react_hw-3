import React from 'react';

const ProductFilter = ({ onChangeCategory }) => {
  return (
    <div className="filter-wrapper">
      <div className="filter-container">
        <label htmlFor="category-select"><strong>Категорія:</strong></label>
        <select id="category-select" onChange={(e) => onChangeCategory(e.target.value)}>
          <option value="all">Всі</option>
          <option value="electronics">Electronics</option>
          <option value="clothes">Clothes</option>
          <option value="books">Books</option>
        </select>
      </div>
    </div>
  );
};

export default ProductFilter;