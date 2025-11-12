import React from 'react';
import Product from './Product';
import laptop from '../pages/laptop.jpg';
import phone from '../pages/phone.jpg';
import tablet from '../pages/tablet.jpg';

const products = [
  { id: 1, name: 'Laptop', price: 1000, image: laptop },
  { id: 2, name: 'Phone', price: 500, image: phone },
  { id: 3, name: 'Tablet', price: 750, image: tablet },
];

const Productlist = ({ addToCart }) => {
  return (
    <div className="product-list">
      <h2>Products</h2>
      <div className="product-grid">
        {products.map((product) => (
          <Product key={product.id} product={product} addToCart={addToCart} />
        ))}
      </div>
    </div>
  );
};

export default Productlist;
