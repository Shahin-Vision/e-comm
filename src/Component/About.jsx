import React from "react";
import image from "../image/6.jpg"; 
import ceoImg from "../image/7.jpg"; 
import execImg from "../image/8.webp"; 
import managerImg from "../image/9.jpeg"; 
import styles from "../Styles/About.module.css"; 

function About() {
  return (
    <div className={styles.Background}>
    <div className={styles.aboutContainer}>
      <div className={styles.aboutImage}>
        <img src={image} alt="Smile Store" />
      </div>

      <div className={styles.aboutContent}>
        <h1>
          <span>Smile Store</span>
        </h1>
        <p>
          Welcome to <strong>Smile Store</strong> – where shopping brings
          happiness! We believe in delivering products that not only meet your
          needs but also bring a smile to your face.
        </p>
        <p>
          Our journey started with a simple idea: to make online shopping easy,
          affordable, and fun. From electronics to fashion and daily essentials,
          Smile Store is your one-stop destination.
        </p>
        <p>
          We’re committed to quality, customer satisfaction, and fast delivery –
          because <strong>your smile is our success 😊</strong>.
        </p>
      </div>
    </div>
  
      <div className={styles.teamSection}>
        <h2>Meet Our Team</h2>
        <div className={styles.teamGrid}>
          <div className={styles.teamCard}>
            <img src={ceoImg} alt="CEO" />
            <h3>Mr Bean</h3>
            <p>Chief Executive Officer</p>
          </div>
          <div className={styles.teamCard}>
            <img src={execImg} alt="Executive" />
            <h3>Thanos</h3>
            <p>Executive Director</p>
          </div>
          <div className={styles.teamCard}>
            <img src={managerImg} alt="Manager" />
            <h3>Captain Jack</h3>
            <p>Operations Manager</p>
          </div>
        </div>
      </div>
  
    </div>
  );
}

export default About;
