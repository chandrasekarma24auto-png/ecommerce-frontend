import React from "react";
import { Link } from "react-router-dom";
import "./About.css";

function About() {
  return (
    <div className="about-container">

      <header className="navbar">
        <h1 className="logo">STAR TECH STORE</h1>

        <nav>
          <Link to="/" className="nav-btn">Home</Link>
          <Link to="/about" className="nav-btn">About</Link>
          <Link to="/products" className="nav-btn">Products</Link>
          <Link to="/cart" className="nav-btn">Cart</Link>
        </nav>
      </header>

      <div className="about-card">

        <h1>About STAR TECH STORE</h1>

        <p>
          STAR TECH STORE is an online shopping platform designed to provide
          customers with the latest technology products at competitive prices.
          We focus on quality, reliability, and customer satisfaction.
        </p>

        <p>
          Our store offers a wide range of electronics including laptops,
          smartphones, wireless earbuds, smart watches, and accessories from
          trusted brands.
        </p>

        <h2>Our Mission</h2>

        <p>
          To make technology accessible to everyone by delivering quality
          products with excellent service and secure online shopping.
        </p>

        <h2>Why Shop With Us?</h2>

        <ul>
          <li>✓ Genuine Products</li>
          <li>✓ Best Market Prices</li>
          <li>✓ Safe & Secure Payments</li>
          <li>✓ Fast Delivery Service</li>
          <li>✓ Friendly Customer Support</li>
        </ul>

      </div>

      <footer className="footer">
        <p>© 2026 STAR TECH STORE</p>
        <p>support@startechstore.com</p>
      </footer>

    </div>
  );
}

export default About;