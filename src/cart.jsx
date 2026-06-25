import React from "react";
import { Link } from "react-router-dom";
import "./Cart.css";

function Cart({ cart }) {
  const total = cart.reduce((sum, item) => {
    const price = Number(item.price.toString().replace(/[^\d]/g, ""));
    return sum + price;
  }, 0);

  return (
    <div className="cart-page">
      {/* Navbar */}
      <header className="navbar">
        <h1 className="logo">STAR COMMERCE</h1>

        <nav>
          <Link to="/" className="nav-btn">
            Home
          </Link>

          <Link to="/about" className="nav-btn">
            About
          </Link>

          <Link to="/products" className="nav-btn">
            Products
          </Link>

          <Link to="/cart" className="nav-btn">
            Cart 
          </Link>
        </nav>
      </header>

      {/* Cart Content */}
      <div className="cart-content">
        <h1 className="cart-title">My Cart</h1>

        {cart.length === 0 ? (
          <h2 className="empty-cart">
            Your cart is empty 🛒
          </h2>
        ) : (
          <>
            <div className="cart-grid">
              {cart.map((item, index) => (
                <div key={index} className="cart-card">
                  <img
                    src={item.image}
                    alt={item.name}
                  />

                  <h2>{item.name}</h2>

                  <p>{item.category}</p>

                  <p>{item.price}</p>
                </div>
              ))}
            </div>

            <div className="total-section">
              <h2>Total: ₹{total.toLocaleString()}</h2>

              <button className="checkout-btn">
                Proceed to Checkout
              </button>
            </div>
          </>
        )}
      </div>

      {/* Footer */}
      <footer className="footer">
        <p>© 2026 Purple E-Commerce</p>
        <p>purplecommerce@gmail.com</p>
      </footer>
    </div>
  );
}

export default Cart;