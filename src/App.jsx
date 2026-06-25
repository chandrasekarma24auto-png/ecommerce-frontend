import { useState } from "react";
import { Routes, Route } from "react-router-dom";

import Home from "./Home";
import About from "./About";
import Products from "./Products";
import Cart from "./Cart";
import Category from "./Category";

function App() {
  const [cart, setCart] = useState([]);

  const addToCart = (product) => {
    setCart((prev) => [...prev, product]);
  };

  return (
    <Routes>
      <Route path="/" element={<Home />} />

      <Route path="/about" element={<About />} />

      <Route
        path="/products"
        element={<Products addToCart={addToCart} />}
      />

      <Route
        path="/cart"
        element={<Cart cart={cart} />}
      />

      <Route
        path="/:category"
        element={<Category addToCart={addToCart} />}
      />
    </Routes>
  );
}

export default App;
/*import { useState } from "react";
import { Routes, Route } from "react-router-dom";
import Home from "./Home";
import Products from "./Products";
import About from "./About";
import Cart from "./Cart";

function App() {
  const [cart, setCart] = useState([]);

  const addToCart = (product) => {
    setCart([...cart, product]);
  };

  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/about" element={<About />} />
      <Route
        path="/products"
        element={<Products addToCart={addToCart} />}
      />
      <Route
        path="/cart"
        element={<Cart cart={cart} />}
      />
    </Routes>
  );
}

export default App;*/
/*
import { Routes, Route } from "react-router-dom";
import Home from "./Home";
import About from "./About";
import Products from "./Products";
import Category from "./category";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/about" element={<About />} />
      <Route path="/products" element={<Products />} />
      <Route path="/:category" element={<Category/>} />
    </Routes>
  );
}

export default App;*/
/*
import {BrowserRouter, Route, Routes,BrowserRouter,Link} from 'react-router-dom';
import Home from './home';
import About from './about';
import Products from './Products';
function App() {
  return (
    <BrowserRouter>
    <nav className="navbar">
      <Link to ="/"> Home </Link>
      <Link to ="/about"> About </Link>
      <Link to ="/products"> Products </Link>
    </nav>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/products" element={<Products />} />
      </Routes>
    </BrowserRouter>
  );
}
export default App;*/