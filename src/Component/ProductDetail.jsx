import React, { useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { fetchProductById } from "../Component/productSlice";
import styles from "../Styles/Productdetail.module.css";

function ProductDetail() {
  const { productId } = useParams();
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const { productDetail: product, loading, error } = useSelector(
    (state) => state.products
  );

  useEffect(() => {
    dispatch(fetchProductById(productId));
  }, [dispatch, productId]);

  const handleAddToCart = () => {
    const savedCart = JSON.parse(localStorage.getItem("cart")) || [];
    savedCart.push(product);
    localStorage.setItem("cart", JSON.stringify(savedCart));

    window.dispatchEvent(new Event("cartUpdated"));
    navigate("/cart");
  };

  if (loading) return <h2>Loading...</h2>;
  if (error) return <h2 style={{ color: "red" }}>{error}</h2>;
  if (!product) return <h2>No product found</h2>;

  return (
    <div className={styles.productDetailBox}>
      <div className={styles.detailLeft}>
        <img src={product.image} alt={product.title} className={styles.detailImg} />
      </div>

      <div className={styles.detailRight}>
        <h1 className={styles.detailTitle}>{product.title}</h1>
        <p className={styles.detailCategory}>Category: {product.category}</p>
        <p className={styles.detailPrice}>${product.price}</p>
        {product.rating && (
          <p className={styles.detailRating}>
            ⭐ {product.rating.rate} / 5 ({product.rating.count} reviews)
          </p>
        )}
        <p className={styles.detailDescription}>{product.description}</p>

        <button className={styles.addBtn} onClick={handleAddToCart}>
          Add to Cart
        </button>
      </div>
    </div>
  );
}

export default ProductDetail;
