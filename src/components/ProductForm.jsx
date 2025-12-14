import React, { useState } from 'react';

const ProductForm = ({ onAddProduct }) => {
  const [formData, setFormData] = useState({
    title: '',
    price: '',
    category: 'electronics',
    description: ''
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const { title, price, description } = formData;

    if (!title || !price || !description) {
      alert('Будь ласка, заповніть всі поля!');
      return;
    }
    if (title.length < 3 || title.length > 50) {
      alert('Назва товару має бути від 3 до 50 символів.');
      return;
    }
    if (Number(price) <= 0) {
      alert('Ціна має бути більше 0.');
      return;
    }
    if (description.length < 10 || description.length > 300) {
      alert('Опис товару має бути від 10 до 300 символів.');
      return;
    }

    const newProduct = {
      ...formData,
      id: crypto.randomUUID(),
      price: Number(price)
    };

    onAddProduct(newProduct);

    setFormData({
      title: '',
      price: '',
      category: 'electronics',
      description: ''
    });
    
    console.log("Доданий товар:", newProduct);
  };

  return (
    <form onSubmit={handleSubmit} className="product-form">
      <h3>Додати новий товар</h3>
      
      <input
        type="text"
        name="title"
        placeholder="Назва товару"
        value={formData.title}
        onChange={handleChange}
      />
      
      <input
        type="number"
        name="price"
        placeholder="Ціна (грн)"
        value={formData.price}
        onChange={handleChange}
      />
      
      <select name="category" value={formData.category} onChange={handleChange}>
        <option value="electronics">Electronics</option>
        <option value="clothes">Clothes</option>
        <option value="books">Books</option>
      </select>
      
      <textarea
        name="description"
        placeholder="Опис товару (10-300 символів)"
        rows="4"
        value={formData.description}
        onChange={handleChange}
      />
      
      <button type="submit">Створити товар</button>
    </form>
  );
};

export default ProductForm;