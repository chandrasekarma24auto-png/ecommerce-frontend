import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import App from "./App";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </React.StrictMode>
);

/*import React from "react";
import ReactDOM from "react-dom/client";
import Home from "./home.jsx";
import "./Home.css";
import productsData from "./productsData.js";
import Products from "./Products.jsx";
import About from "./about.jsx";
import "./About.css";
ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <Home />
    <About />
    <Products products={productsData} />
  </React.StrictMode>
);*/
