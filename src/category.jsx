/*import React from "react";
import { useParams, Link } from "react-router-dom";
import products from "./productsData";
import "./Product.css";
function CategoryPage() {
  const { category } = useParams();

  const filteredProducts = products.filter(
    (product) =>
      product.category.toLowerCase().replace(/\s/g, "") ===
      category.toLowerCase()
  );

  return (
    <div className="products-page">
      <header className="navbar">
        <h1 className="logo">Purple E-Commerce</h1>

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
        </nav>
      </header>

      <h1 className="title">{category.toUpperCase()}</h1>

      <div className="products-grid">
        {filteredProducts.map((product) => (
          <div key={product.id} className="product-card">
            <img src={product.image} alt={product.name} />

            <h2>{product.name}</h2>

            <p className="price">{product.price}</p>

            <p className="description">
              {product.description}
            </p>

            <button className="buy-btn">
              Buy Now
            </button>

            <button className="cart-btn">
              Add to Cart
            </button>
          </div>
        ))}
      </div>

      <footer className="footer">
        <p>© 2026 Purple E-Commerce</p>
        <p>purplecommerce@gmail.com</p>
      </footer>
    </div>
  );
}

export default CategoryPage;*/
import React from "react";
import { useParams, Link } from "react-router-dom";
import products from "./productsData";
import "./Product.css";

function CategoryPage({ addToCart }) {
  const { category } = useParams();

  const filteredProducts = products.filter(
    (product) =>
      product.category.toLowerCase().replace(/\s/g, "") ===
      category.toLowerCase()
  );

  return (
    <div className="products-page">
      <header className="navbar">
        <h1 className="logo">STAR TECH STORE</h1>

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

      <div className="title-section">
        <h1 className="title">{category.toUpperCase()}</h1>
        <p className="subtitle">
          Explore the best {category} products available in our store.
        </p>
      </div>

      <div className="products-grid">
        {filteredProducts.length > 0 ? (
          filteredProducts.map((product) => (
            <div key={product.id} className="product-card">
              <img src={product.image} alt={product.name} />

              <h2>{product.name}</h2>

              <p className="category">{product.category}</p>

              <p className="price">₹{product.price}</p>

              <p className="description">
                {product.description}
              </p>

              <div className="btn-group">
                <button className="buy-btn">
                  Order Now
                </button>

                <button
                  className="cart-btn"
                  onClick={() => addToCart(product)}
                >
                  Add to Cart
                </button>
              </div>
            </div>
          ))
        ) : (
          <h2 style={{ textAlign: "center" }}>
            No products found in this category.
          </h2>
        )}
      </div>

      <footer className="footer">
        <p>© 2026 STAR TECH STORE</p>
        <p>support@startechstore.com</p>
      </footer>
    </div>
  );
}

export default CategoryPage;