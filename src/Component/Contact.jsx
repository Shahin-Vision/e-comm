import React from "react";
import styles from "../Styles/Contact.module.css";

function Contact() {
  return (
    <div className={styles.contactContainer}>
      <h1>Contact Us</h1>
      <p>We’d love to hear from you! Reach out to us anytime.</p>

      <div className={styles.contactInfo}>
        <div>
          <h3>📍 Address</h3>
          <p>Smile Store Pvt Ltd<br />Calicut, Kerala, India</p>
        </div>
        <div>
          <h3>📞 Phone</h3>
          <p>+91 98765 43210</p>
        </div>
        <div>
          <h3>✉️ Email</h3>
          <p>support@smilestore.com</p>
        </div>
      </div>

      <form className={styles.contactForm}>
        <input type="text" placeholder="Your Name" required />
        <input type="email" placeholder="Your Email" required />
        <textarea placeholder="Your Message" rows="5" required></textarea>
        <button type="submit">Send Message</button>
      </form>
    </div>
  );
}

export default Contact;
