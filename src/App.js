import { useState } from "react";
import { Route, Routes } from "react-router-dom";
import Navigation from "./Component/Navigation";
import Footer from "./Component/Footer";
import Home from "./Component/Home";
import About from "./Component/About";
import Contact from "./Component/Contact";
import Cart from "./Component/Cart";
import ProductList from "./Component/ProductList";
import ProductDetail from "./Component/ProductDetail";
import Login from "./Component/Login";
function App() {
  const [cartItems, setCartItems] = useState([]);
  const addToCart = (product) => {
    setCartItems([...cartItems, product]);
  };
  return (
    <div className="App">
      {" "}
      <header>
        {" "}
        <Navigation cartCount={cartItems.length} />{" "}
      </header>{" "}
      <main>
        {" "}
        <Routes>
          {" "}
          <Route path="/" element={<Home />} />{" "}
          <Route path="/login" element={<Login />} />{" "}
          <Route path="/products" element={<ProductList />} />{" "}
          <Route
            path="/products/:productId"
            element={<ProductDetail addToCart={addToCart} />}
          />{" "}
          <Route path="/about" element={<About />} />{" "}
          <Route path="/contact" element={<Contact />} />{" "}
          <Route path="/cart" element={<Cart items={cartItems} />} />{" "}
        </Routes>{" "}
      </main>{" "}
      <footer>
        {" "}
        <Footer />{" "}
      </footer>{" "}
    </div>
  );
}
export default App;
