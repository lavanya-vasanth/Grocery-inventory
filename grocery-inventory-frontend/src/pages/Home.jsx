import React from "react";
import Header from "../components/Header";
import Footer from "../components/Footer";
import { useNavigate } from "react-router-dom";

const Home = () => {
  const navigate = useNavigate();

  return (
    <div style={styles.page}>
      <Header />

      {/* HERO SECTION */}
      <div style={styles.hero}>
        <div style={styles.overlay}>
          <h1 style={styles.title}>Grocery Inventory Management System</h1>

          <p style={styles.subtitle}>
            Manage grocery products, monitor stock levels, and track sales
            easily with our smart inventory system.
          </p>

          <button style={styles.loginBtn} onClick={() => navigate("/login")}>
            Login
          </button>
        </div>
      </div>

      {/* FEATURES */}
      <div style={styles.features}>
        <h2 style={styles.sectionTitle}>Key Features</h2>

        <div style={styles.cards}>
          <div style={{ ...styles.card, background: "#ecfdf5" }}>
            <img
              src="https://cdn-icons-png.flaticon.com/512/2331/2331970.png"
              alt="product"
              style={styles.icon}
            />
            <h3>Product Management</h3>
            <p>Add, update and manage grocery products easily.</p>
          </div>

          <div style={{ ...styles.card, background: "#fff7ed" }}>
            <img
              src="https://cdn-icons-png.flaticon.com/512/263/263142.png"
              alt="stock"
              style={styles.icon}
            />
            <h3>Stock Monitoring</h3>
            <p>Track stock levels and get alerts for low inventory.</p>
          </div>

          <div style={{ ...styles.card, background: "#eff6ff" }}>
            <img
              src="https://cdn-icons-png.flaticon.com/512/1170/1170678.png"
              alt="sales"
              style={styles.icon}
            />
            <h3>Sales Tracking</h3>
            <p>Monitor daily and monthly grocery sales performance.</p>
          </div>
        </div>
      </div>

      {/* PRODUCT SHOWCASE */}
      <div style={styles.products}>
        <h2 style={styles.sectionTitle}>Fresh Grocery Products</h2>

        <div style={styles.productGrid}>
          <img
            src="https://images.unsplash.com/photo-1610348725531-843dff563e2c"
            style={styles.productImg}
          />

          <img
            src="https://images.unsplash.com/photo-1542838132-92c53300491e"
            style={styles.productImg}
          />

          <img
            src="https://images.unsplash.com/photo-1579113800032-c38bd7635818"
            style={styles.productImg}
          />

          <img
            src="https://images.unsplash.com/photo-1506806732259-39c2d0268443"
            style={styles.productImg}
          />
        </div>
      </div>

      {/* ABOUT SECTION */}
      <div style={styles.about}>
        <h2 style={styles.sectionTitle}>About the System</h2>

        <div style={styles.aboutGrid}>
          <div style={styles.aboutCard}>
            <img
              src="https://cdn-icons-png.flaticon.com/512/1046/1046784.png"
              style={styles.aboutIcon}
            />
            <h3>Inventory Management</h3>
            <p>
              Track grocery items, manage product details, and maintain
              accurate inventory records easily.
            </p>
          </div>

          <div style={styles.aboutCard}>
            <img
              src="https://cdn-icons-png.flaticon.com/512/3081/3081559.png"
              style={styles.aboutIcon}
            />
            <h3>Real-Time Monitoring</h3>
            <p>
              Monitor stock levels in real time and receive alerts when
              products are running low.
            </p>
          </div>

          <div style={styles.aboutCard}>
            <img
              src="https://cdn-icons-png.flaticon.com/512/3135/3135679.png"
              style={styles.aboutIcon}
            />
            <h3>Business Insights</h3>
            <p>
              Analyze sales performance and improve decision making using
              accurate inventory data.
            </p>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
};

const styles = {
  page: {
    display: "flex",
    flexDirection: "column",
    minHeight: "100vh",
    fontFamily: "Poppins, sans-serif",
  },

  hero: {
    height: "80vh",
    backgroundImage:
      "url('https://images.unsplash.com/photo-1542838132-92c53300491e')",
    backgroundSize: "cover",
    backgroundPosition: "center",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
  },

  overlay: {
    background: "rgba(0,0,0,0.6)",
    padding: "40px",
    borderRadius: "12px",
    textAlign: "center",
    color: "white",
  },

  title: {
    fontSize: "42px",
    fontWeight: "600",
    marginBottom: "15px",
  },

  subtitle: {
    fontSize: "18px",
    marginBottom: "25px",
    color: "#e5e7eb",
  },

  loginBtn: {
    background: "#22c55e",
    border: "none",
    padding: "12px 30px",
    borderRadius: "6px",
    color: "white",
    fontSize: "16px",
    cursor: "pointer",
  },

  features: {
    padding: "60px 40px",
    textAlign: "center",
    background: "#f9fafb",
  },

  sectionTitle: {
    marginBottom: "35px",
    fontSize: "30px",
    fontWeight: "600",
    color: "#1f2937",
  },

  cards: {
    display: "flex",
    justifyContent: "center",
    gap: "30px",
    flexWrap: "wrap",
  },

  card: {
    width: "260px",
    padding: "25px",
    borderRadius: "12px",
    boxShadow: "0 5px 15px rgba(0,0,0,0.1)",
  },

  icon: {
    width: "60px",
    marginBottom: "10px",
  },

  products: {
    padding: "60px 40px",
    textAlign: "center",
    background: "#ecfeff",
  },

  productGrid: {
    display: "flex",
    justifyContent: "center",
    gap: "20px",
    flexWrap: "wrap",
  },

  productImg: {
    width: "230px",
    height: "160px",
    objectFit: "cover",
    borderRadius: "10px",
  },

  about: {
    padding: "70px 40px",
    background: "#f0fdf4",
    textAlign: "center",
  },

  aboutGrid: {
    display: "flex",
    justifyContent: "center",
    gap: "30px",
    flexWrap: "wrap",
  },

  aboutCard: {
    width: "260px",
    background: "white",
    padding: "25px",
    borderRadius: "12px",
    boxShadow: "0 5px 15px rgba(0,0,0,0.1)",
  },

  aboutIcon: {
    width: "60px",
    marginBottom: "10px",
  },
};

export default Home;