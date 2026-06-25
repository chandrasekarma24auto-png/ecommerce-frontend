import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import "./Product.css";

function Products({ addToCart }) {
  const [products, setProducts] = useState([]);

  async function getProducts() {
    try {
      const response = await fetch("http://localhost:3000/getproducts");
      const result = await response.json();
      setProducts(result);
    } catch (error) {
      console.log("Error:", error);
    }
  }

  useEffect(() => {
    getProducts();
  }, []);

  return (
    <div className="products-page">
      <header className="navbar">
        <h1 className="logo">STAR TECH STORE</h1>

        <nav>
          <Link to="/" className="nav-btn">Home</Link>
          <Link to="/about" className="nav-btn">About Us</Link>
          <Link to="/products" className="nav-btn">Shop</Link>
          <Link to="/cart" className="nav-btn">My Cart</Link>
        </nav>
      </header>

      <section className="title-section">
        <h1 className="title">Latest Products</h1>
        <p className="subtitle">
          Discover the newest gadgets and technology products.
        </p>
      </section>

      <div className="products-grid">
        {products.map((product) => (
          <div key={product._id} className="product-card">
            <img src={product.image} alt={product.name} />

            <h2>{product.name}</h2>

            <p className="category">{product.category}</p>

            <p className="price">₹{product.price}</p>

            <p className="description">{product.description}</p>

            <div className="btn-group">
              <button className="buy-btn">
                Order Now
              </button>

              <button
                className="cart-btn"
                onClick={() => addToCart(product)}
              >
                Add Item
              </button>
            </div>
          </div>
        ))}
      </div>

      <footer className="footer">
        <p>© 2026 STAR TECH STORE</p>
      </footer>
    </div>
  );
}

export default Products;