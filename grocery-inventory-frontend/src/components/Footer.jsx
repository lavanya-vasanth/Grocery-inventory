import React from "react";

const Footer = () => {
  return (
    <div style={styles.footer}>
      <p>© 2026 Grocery Inventory System | All Rights Reserved</p>
    </div>
  );
};

const styles = {
  footer: {
    background: "#1f2937",
    color: "white",
    textAlign: "center",
    padding: "10px",
    marginTop: "20px",
  },
};

export default Footer;