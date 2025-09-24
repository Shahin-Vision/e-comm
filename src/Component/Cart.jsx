import React, { useEffect, useState } from "react";
import styles from "../Styles/Cart.module.css";

function Cart() {
  const [cartItems, setCartItems] = useState([]);

  useEffect(() => {
    const savedCart = JSON.parse(localStorage.getItem("cart")) || [];
    // Ensure each item has a quantity property
    const cartWithQty = savedCart.map(item => ({ ...item, quantity: item.quantity || 1 }));
    setCartItems(cartWithQty);
  }, []);

  const updateCart = (updatedCart) => {
    setCartItems(updatedCart);
    localStorage.setItem("cart", JSON.stringify(updatedCart));
    window.dispatchEvent(new Event("cartUpdated"));
  };

  const removeFromCart = (id) => {
    const updatedCart = cartItems.filter((item) => item.id !== id);
    updateCart(updatedCart);
  };

  const increaseQuantity = (id) => {
    const updatedCart = cartItems.map(item =>
      item.id === id ? { ...item, quantity: item.quantity + 1 } : item
    );
    updateCart(updatedCart);
  };

  const decreaseQuantity = (id) => {
    const updatedCart = cartItems.map(item =>
      item.id === id && item.quantity > 1
        ? { ...item, quantity: item.quantity - 1 }
        : item
    );
    updateCart(updatedCart);
  };

  const getTotal = () => {
    return cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0).toFixed(2);
  };

  if (cartItems.length === 0) {
    return <h2 className={styles.empty}>Your Cart is Empty 🛒</h2>;
  }

  return (
    <div className={styles.cartContainer}>
      <h1 className={styles.title}>Your Shopping Cart</h1>
      {cartItems.map((item) => (
        <div className={styles.cartItem} key={item.id}>
          <img src={item.image} alt={item.title} className={styles.itemImg} />
          <div className={styles.itemDetails}>
            <h3>{item.title}</h3>
            <p className={styles.price}>${item.price}</p>
            {/* Quantity Controls */}
            <div className={styles.quantityControls}>
              <button onClick={() => decreaseQuantity(item.id)}>-</button>
              <span>{item.quantity}</span>
              <button onClick={() => increaseQuantity(item.id)}>+</button>
            </div>
            <button
              onClick={() => removeFromCart(item.id)}
              className={styles.removeBtn}
            >
              Remove
            </button>
          </div>
        </div>
      ))}
      <div className={styles.totalBox}>
        <h2>Total: ${getTotal()}</h2>
        <button className={styles.checkoutBtn}>Proceed to Checkout</button>
      </div>
    </div>
  );
}

export default Cart;
