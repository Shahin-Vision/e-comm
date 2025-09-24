import React from "react";
import { FaFacebookF, FaTwitter, FaInstagram, FaLinkedinIn } from "react-icons/fa";

function Footer() {
  const footerStyle = {
    backgroundColor: "#1a1a1a",
    color: "#fff",
    padding: "30px 20px",
    fontFamily: "Arial, sans-serif",
  };

  const columnsRowStyle = {
    display: "flex",
    justifyContent: "space-between",
    flexWrap: "wrap",
    fontSize: "14px",
  };

  const columnStyle = {
    flex: "1 1 180px",
    margin: "10px",
  };

  const headingStyle = {
    fontWeight: "bold",
    fontSize: "16px",
    marginBottom: "10px",
  };

  const socialIconStyle = {
    display: "inline-block",
    marginRight: "10px",
    color: "#fff",
    fontSize: "20px",
    cursor: "pointer",
  };

  const copyStyle = {
    textAlign: "center",
    marginTop: "20px",
    fontSize: "14px",
    color: "#aaa",
  };

  return (
    <footer style={footerStyle}>
      {/* Columns with Heading above Content */}
      <div style={columnsRowStyle}>
        <div style={columnStyle}>
          <h4 style={headingStyle}>About</h4>
          <p>We are a leading store providing quality products to our customers.</p>
        </div>

        <div style={columnStyle}>
          <h4 style={headingStyle}>Help</h4>
          <p>FAQ</p>
          <p>Shipping</p>
          <p>Returns</p>
          <p>Terms & Conditions</p>
        </div>

        <div style={columnStyle}>
          <h4 style={headingStyle}>Consumer Policy</h4>
          <p>Email: hr@store.com</p>
          <p>Careers</p>
          <p>Opportunities</p>
        </div>

        <hr/>

        <div style={columnStyle}>
          <h4 style={headingStyle}>Contact</h4>
          <p>Email: support@store.com</p>
          <p>123 Main Street, City, Country</p>
        </div>

        <div style={columnStyle}>
          <h4 style={headingStyle}>Follow Us</h4>
          <FaFacebookF style={socialIconStyle} />
          <FaTwitter style={ socialIconStyle} />
          <FaInstagram style={socialIconStyle} />
          <FaLinkedinIn style={socialIconStyle} />
        </div>
      </div>

      <p style={copyStyle}>© 2025 Your Store. All rights reserved.</p>
    </footer>
  );
}

export default Footer;
