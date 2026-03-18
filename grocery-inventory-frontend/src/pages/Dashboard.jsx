import React, { useState, useEffect } from "react";
import Header from "../components/Header";
import Products from "./Products";
import Stocks from "./Stocks";
import Orders from "./Orders";
import Categories from "./Categories";

const Dashboard = () => {
  const [page, setPage] = useState("dashboard");
  const [selectedCategory, setSelectedCategory] = useState(null);

  const [products, setProducts] = useState(() => {
    const saved = localStorage.getItem("products");
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem("products", JSON.stringify(products));
  }, [products]);

  const totalQuantity = products.reduce(
    (sum, p) => sum + Number(p.quantity || 0),
    0
  );

  const lowStock = products.filter((p) => p.quantity < 10).length;

  const totalOrders = JSON.parse(localStorage.getItem("orders") || "[]").length;

  return (
    <div style={styles.page}>
      <Header />

      <div style={styles.container}>
        {/* SIDEBAR */}
        <div style={styles.sidebar}>
          <h2 style={styles.logo}>📦 Inventory</h2>

          <p style={styles.menu} onClick={() => setPage("dashboard")}>
            Dashboard
          </p>

          <p style={styles.menu} onClick={() => setPage("products")}>
            Products
          </p>

          <p style={styles.menu} onClick={() => setPage("stocks")}>
            Stocks
          </p>

          <p style={styles.menu} onClick={() => setPage("orders")}>
            Orders
          </p>

          <p style={styles.menu} onClick={() => setPage("categories")}>
            Categories
          </p>
        </div>

        {/* CONTENT */}
        <div style={styles.content}>
          {page === "dashboard" && (
            <div>

              {/* WELCOME SECTION */}
              <div style={styles.hero}>
                <div style={styles.heroText}>
                  <h2 style={styles.heroTitle}>
                    Welcome to Grocery Inventory Dashboard
                  </h2>

                  <p style={styles.heroDesc}>
                    Manage grocery products, track stock levels, monitor orders,
                    and organize categories using this smart inventory
                    management system.
                  </p>

                  <ul style={styles.heroList}>
                    <li>📦 Manage grocery products efficiently</li>
                    <li>📊 Monitor stock levels in real time</li>
                    <li>🛒 Track and manage customer orders</li>
                    <li>⚡ Improve store productivity</li>
                  </ul>
                </div>

                <img
                  src="https://images.unsplash.com/photo-1542838132-92c53300491e"
                  alt="grocery"
                  style={styles.heroImage}
                />
              </div>

              {/* DASHBOARD CARDS */}
              <h2 style={{ margin: "30px 0 20px" }}>Dashboard Overview</h2>

              <div style={styles.cards}>
                <div style={styles.card}>
                  <h3>📦 Total Products</h3>
                  <p>{products.length}</p>
                </div>

                <div style={styles.card}>
                  <h3>🧮 Total Quantity</h3>
                  <p>{totalQuantity}</p>
                </div>

                <div style={styles.card}>
                  <h3>⚠️ Low Stock</h3>
                  <p>{lowStock}</p>
                </div>

                <div style={styles.card}>
                  <h3>🛒 Total Orders</h3>
                  <p>{totalOrders}</p>
                </div>
              </div>

              {/* ABOUT SECTION */}
              <div style={styles.infoSection}>
                <h2 style={styles.infoTitle}>About Inventory Management</h2>

                <div style={styles.infoGrid}>
                  <div style={styles.infoCard}>
                    <h3>📦 Product Management</h3>
                    <p>
                      Add and manage grocery products easily with proper
                      categorization and quantity tracking.
                    </p>
                  </div>

                  <div style={styles.infoCard}>
                    <h3>📊 Stock Monitoring</h3>
                    <p>
                      Monitor stock levels and detect low stock items to avoid
                      inventory shortages.
                    </p>
                  </div>

                  <div style={styles.infoCard}>
                    <h3>🛒 Order Management</h3>
                    <p>
                      Track customer orders and manage order history for better
                      inventory planning.
                    </p>
                  </div>

                  <div style={styles.infoCard}>
                    <h3>⚡ Business Insights</h3>
                    <p>
                      Analyze inventory data and improve business decisions
                      using dashboard statistics.
                    </p>
                  </div>
                </div>
              </div>

              {/* IMAGE GALLERY */}
              <div style={styles.gallery}>
                <img
                  src="https://images.unsplash.com/photo-1610348725531-843dff563e2c"
                  style={styles.image}
                />

                <img
                  src="https://images.unsplash.com/photo-1506806732259-39c2d0268443"
                  style={styles.image}
                />

                <img
                  src="https://images.unsplash.com/photo-1579113800032-c38bd7635818"
                  style={styles.image}
                />

                <img
                  src="https://images.unsplash.com/photo-1504674900247-0877df9cc836"
                  style={styles.image}
                />
              </div>

            </div>
          )}

          {page === "products" && (
            <Products
              products={products}
              setProducts={setProducts}
              selectedCategory={selectedCategory}
            />
          )}

          {page === "stocks" && <Stocks products={products} />}

          {page === "orders" && <Orders products={products} />}

          {page === "categories" && (
            <Categories
              products={products}
              setPage={setPage}
              setSelectedCategory={setSelectedCategory}
              setProducts={setProducts}
            />
          )}
        </div>
      </div>
    </div>
  );
};

const styles = {
  page: {
    background: "#eef2f7",
    minHeight: "100vh",
    fontFamily: "Poppins, sans-serif",
  },

  container: {
    display: "flex",
  },

  sidebar: {
    width: "240px",
    background: "linear-gradient(#10b981,#047857)",
    color: "white",
    padding: "25px",
    minHeight: "100vh",
  },

  logo: {
    marginBottom: "30px",
  },

  menu: {
    padding: "12px",
    borderRadius: "8px",
    cursor: "pointer",
    marginBottom: "10px",
  },

  content: {
    flex: 1,
    padding: "40px",
  },

  hero: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    background: "white",
    padding: "35px",
    borderRadius: "14px",
    boxShadow: "0 8px 20px rgba(0,0,0,0.08)",
    gap: "30px",
  },

  heroText: {
    maxWidth: "600px",
  },

  heroTitle: {
    fontSize: "28px",
    marginBottom: "12px",
  },

  heroDesc: {
    fontSize: "16px",
    lineHeight: "1.6",
    marginBottom: "15px",
  },

  heroList: {
    paddingLeft: "20px",
    lineHeight: "1.8",
  },

  heroImage: {
    width: "260px",
    height: "180px",
    objectFit: "cover",
    borderRadius: "12px",
  },

  cards: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit,minmax(220px,1fr))",
    gap: "20px",
  },

  card: {
    background: "white",
    padding: "25px",
    borderRadius: "12px",
    textAlign: "center",
    fontSize: "18px",
    fontWeight: "bold",
    boxShadow: "0 6px 15px rgba(0,0,0,0.1)",
  },

  infoSection: {
    marginTop: "40px",
    background: "white",
    padding: "30px",
    borderRadius: "12px",
    boxShadow: "0 6px 15px rgba(0,0,0,0.1)",
  },

  infoTitle: {
    marginBottom: "25px",
  },

  infoGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit,minmax(220px,1fr))",
    gap: "20px",
  },

  infoCard: {
    background: "#f9fafb",
    padding: "20px",
    borderRadius: "10px",
    lineHeight: "1.6",
  },

  gallery: {
    marginTop: "30px",
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit,minmax(180px,1fr))",
    gap: "15px",
  },

  image: {
    width: "100%",
    height: "130px",
    objectFit: "cover",
    borderRadius: "10px",
  },
};

export default Dashboard;