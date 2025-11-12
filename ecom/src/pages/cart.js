import React from 'react';
const cart = ({ cartItems, removeFromCart, closeCart }) => {
  return (
    <div className="cart-overlay">
      <div className="cart-container">
        <button className="close-btn" onClick={closeCart}>×</button>
        <h2>Shopping Cart</h2>
        {cartItems.length === 0 ? (
          <p>No items in cart</p>
        ) : (
          cartItems.map((item) => (
            <div key={item.id} className="cart-item">
              <img src={item.image} alt={item.name} className="cart-image" />
              <div>
                <h3>{item.name}</h3>
                <p>Price: ${item.price}</p>
              </div>
              <button onClick={() => removeFromCart(item)}>Remove</button>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default cart;
