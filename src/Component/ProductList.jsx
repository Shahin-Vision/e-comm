import React, { useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import { fetchProducts } from "../Component/productSlice";
import { NavLink } from "react-router-dom";
import styles from "../Styles/Productlist.module.css";

function ProductList() {
  const dispatch = useDispatch();
  const products = useSelector((state) => state.products.filteredProducts);

  useEffect(() => {
    dispatch(fetchProducts());
  }, [dispatch]);

  return (
    <div className={styles.productGrid}>
      {products.map((p) => (
        <div key={p.id} className={styles.productCard}>
          <NavLink to={`/products/${p.id}`} className={styles.cardImgBox}>
            <img src={p.image} alt={p.title} className={styles.productImg} />
          </NavLink>
          <div className={styles.cardInfo}>
            <h3 className={styles.productTitle}>{p.title}</h3>
            <p className={styles.productPrice}>${p.price}</p>
          </div>
        </div>
      ))}
    </div>
  );
}

export default ProductList;
