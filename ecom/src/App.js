import React, { useState } from 'react';
import Productlist from './pages/Productlist';
import Cart from './pages/cart';
import './App.css';

function App() {
  const [cartItems, setCartItems] = useState([]);
  const [showCart, setShowCart] = useState(false);

  const addToCart = (product) => {
    setCartItems([...cartItems, product]);
  };

  const removeFromCart = (product) => {
    setCartItems(cartItems.filter((item) => item.id !== product.id));
  };

  const toggleCart = () => {
    setShowCart(!showCart);
  };

  return (
    <div className="App">
      <header>
        <h1>MyEcom</h1>
        <button className="cart-btn" onClick={toggleCart}>
          🛒 Cart ({cartItems.length})
        </button>
      </header>

      <Productlist addToCart={addToCart} />
      {showCart && (
        <Cart
          cartItems={cartItems}
          removeFromCart={removeFromCart}
          closeCart={toggleCart}
        />
      )}
    </div>
  );
}

export default App;
