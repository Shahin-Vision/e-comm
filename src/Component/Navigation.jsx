import React, { useState, useEffect } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { filterByCategory } from "../Component/productSlice";
import styles from "../Styles/Navigation.module.css";
import logo from "../image/123.jpg";
import { FaListAlt, FaHome } from "react-icons/fa";

function Navigation() {
  const [cartCount, setCartCount] = useState(0);
  const [searchQuery, setSearchQuery] = useState("");
  const dispatch = useDispatch();
  const activeCategory = useSelector((state) => state.products.category);
  const navigate = useNavigate();

  const updateCartCount = () => {
    const cart = JSON.parse(localStorage.getItem("cart")) || [];
    setCartCount(cart.length);
  };

  useEffect(() => {
    updateCartCount();
    window.addEventListener("cartUpdated", updateCartCount);
    window.addEventListener("storage", updateCartCount);
    return () => {
      window.removeEventListener("cartUpdated", updateCartCount);
      window.removeEventListener("storage", updateCartCount);
    };
  }, []);

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) console.log("Searching for:", searchQuery);
  };

  const categories = ["all", "electronics", "jewelery", "men's clothing", "women's clothing"];

  return (
    <nav className={styles.navbar}>
      {/* Logo */}
      <div className={styles.logo}>
        <NavLink to="/" className={styles.logoLink}>
          <img src={logo} alt="Logo" className={styles.logoImg} />
          <span>Smile Store</span>
        </NavLink>
      </div>

      {/* Search Bar */}
      <form onSubmit={handleSearch} className={styles.searchForm}>
        <input
          type="text"
          placeholder="Search for products..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className={styles.searchInput}
        />
        <button type="submit" className={styles.searchBtn}>Search</button>
      </form>

      {/* Right Side Links */}
      <ul className={styles.navLinks}>
        <li>
          <NavLink to="/login" className={styles.link}>Login</NavLink>
        </li>
        <li>
          <NavLink to="/" className={styles.link} onClick={() => dispatch(filterByCategory("all"))}>
            <FaHome style={{ marginRight: "5px" }} /> Home
          </NavLink>
        </li>
        <li>
          <NavLink to="/cart" className={styles.link}>
            🛒 Cart {cartCount > 0 && <span className={styles.badge}>{cartCount}</span>}
          </NavLink>
        </li>
        <li>
          <NavLink to="/products" className={styles.link} onClick={() => dispatch(filterByCategory("all"))}>
            Products
          </NavLink>
        </li>

        {/* Categories Dropdown */}
        <li className={styles.dropdown}>
          <span className={styles.link}>
            <FaListAlt style={{ marginRight: "5px" }} /> Categories ▾
          </span>
          <ul className={styles.dropdownContent}>
            {categories.map((cat) => (
              <li
                key={cat}
                className={activeCategory === cat ? styles.active : ""}
                onClick={() => {
                  dispatch(filterByCategory(cat));
                  navigate("/products"); // Redirect to Products page
                }}
              >
                {cat.toUpperCase()}
              </li>
            ))}
          </ul>
        </li>

        <li><NavLink to="/about" className={styles.link}>About Us</NavLink></li>
        <li><NavLink to="/contact" className={styles.link}>Contact Us</NavLink></li>
      </ul>
    </nav>
  );
}

export default Navigation;
