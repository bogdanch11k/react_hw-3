import React, { useState } from 'react';
import ProductForm from './components/ProductForm.jsx';
import ProductFilter from './components/ProductFilter.jsx';
import ProductList from './components/ProductList.jsx';
import './App.css';

const App = () => {
  const [products, setProducts] = useState([]);
  const [filterCategory, setFilterCategory] = useState("all");

  const onAddProduct = (newProduct) => {
    setProducts((prevProducts) => [...prevProducts, newProduct]);
  };

  const onChangeCategory = (category) => {
    setFilterCategory(category);
  };

  const filteredProducts = filterCategory === "all"
    ? products
    : products.filter((p) => p.category === filterCategory);

  return (
    <div className="app-container">
      <h1>Управління товарами</h1>
      
      <ProductForm onAddProduct={onAddProduct} />
      
      <ProductFilter onChangeCategory={onChangeCategory} />
      
      <ProductList products={filteredProducts} />
    </div>
  );
};

export default App;