import React from "react";
import { Link } from "react-router-dom";
import "./Home.css";

function Home() {
  return (
    <div className="container">
      <header className="navbar">
        <h1 className="logo">STAR TECH STORE</h1>

        <nav>
          <Link to="/" className="nav-btn">Home</Link>
          <Link to="/about" className="nav-btn">About</Link>
          <Link to="/products" className="nav-btn">Products</Link>
          <Link to="/cart" className="nav-btn">Cart</Link>
        </nav>
      </header>

      <main className="main-content">

        <section className="hero">
          <h1>Welcome to STAR TECH STORE</h1>
          <p>Explore the latest gadgets and technology products</p>
          <Link to="/products" className="shop-btn">
            Shop Now
          </Link>
        </section>

        <section className="categories">
          <h2>Popular Categories</h2>

          <div className="category-grid">
            <Link to="/laptops" className="category-card">
              💻
              <span>Laptops</span>
            </Link>

            <Link to="/mobiles" className="category-card">
              📱
              <span>Mobiles</span>
            </Link>

            <Link to="/earbuds" className="category-card">
              🎧
              <span>Earbuds</span>
            </Link>

            <Link to="/smartwatches" className="category-card">
              ⌚
              <span>Smart Watches</span>
            </Link>
          </div>
        </section>

      </main>

      <footer className="footer">
        <p>© 2026 STAR TECH STORE</p>
        <p>support@startechstore.com</p>
      </footer>
    </div>
  );
}

export default Home;