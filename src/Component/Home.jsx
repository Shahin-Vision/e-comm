import React, { useState, useEffect } from "react";
import styles from "../Styles/Home.module.css";
import banner1 from "../image/10.webp";
import banner2 from "../image/11.webp";
import banner3 from "../image/12.webp";
import mobile from "../image/13.webp";
import fashion from "../image/14.webp";
import electronics from "../image/15.jpeg";
import home from "../image/16.jpeg";
import appliances from "../image/17.jpg";
import toys from "../image/18.jpg";
import mobile1 from "../image/19.webp";
import mobile2 from "../image/20.webp";
import mobile3 from "../image/21.webp";
import mobile4 from "../image/22.webp";
import mobile5 from "../image/23.webp";
import mobile6 from "../image/24.webp";
import mobile7 from "../image/26.webp";

function Home() {
  const images = [banner1, banner2, banner3];

  const categories = [
    { name: "Mobiles", image: mobile },
    { name: "Fashion", image: fashion },
    { name: "Electronics", image: electronics },
    { name: "Home", image: home },
    { name: "Appliances", image: appliances },
    { name: "Toys", image: toys },
  ];

  const mobiles = [
    { id: 1, name: "Samsung s25 Ultra", price: "From ₹68,999", image: mobile1 },
    { id: 2, name: "Google Pixel 9", price: "From ₹62,999", image: mobile2 },
    { id: 3, name: "Nothing Phone", price: "From ₹22,999", image: mobile3 },
    { id: 4, name: "Apple iPhone 15 Pro Max", price: "From ₹99,999", image: mobile4 },
    { id: 5, name: "realme 15 Pro 5G", price: "From ₹33,999", image: mobile5 },
    { id: 6, name: "POCO F7 5G", price: "From ₹33,999", image: mobile6 },
    { id: 7, name: "OnePlus Nord 5 5G", price: "From ₹34,999", image: mobile7 },
  ];

  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % images.length);
    }, 3000);
    return () => clearInterval(timer);
  }, [images.length]);

  return (
    <div>
      {/* Categories */}
      <div className={styles.container}>
        {categories.map((cat, index) => (
          <div key={index} className={styles.category}>
            <img src={cat.image} alt={cat.name} className={styles.image} />
            <p>{cat.name}</p>
          </div>
        ))}
      </div>

      {/* Carousel */}
      <div className={styles.carousel}>
        <img src={images[index]} alt="banner" />
      </div>

      {/* Mobile Products */}
      <h2 className={styles.heading}>Mobiles</h2>
      <div className={styles.cardGrid}>
        {mobiles.map((mobile) => (
          <div key={mobile.id} className={styles.card}>
            <img src={mobile.image} alt={mobile.name} className={styles.image} />
            <p className={styles.name}>{mobile.name}</p>
            <p className={styles.price}>{mobile.price}</p>
          </div>
        ))}
      </div>

      {/* Banners */}
      <div className={styles.bannerSection}>
        <img src={require("../image/27.webp")} alt="Banner 1" className={styles.bannerImg} />
        <img src={require("../image/28.webp")} alt="Banner 2" className={styles.bannerImg} />
        <img src={require("../image/29.webp")} alt="Banner 3" className={styles.bannerImg} />
      </div>
    </div>
  );
}

export default Home;
