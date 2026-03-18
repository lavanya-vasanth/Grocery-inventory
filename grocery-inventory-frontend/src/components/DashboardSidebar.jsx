import React from "react";

const DashboardSidebar = ({ setPage }) => {
  return (
    <div style={styles.sidebar}>
      <h2 style={styles.title}>Admin</h2>

      <ul style={styles.menu}>
        <li style={styles.item} onClick={() => setPage("dashboard")}>
          Dashboard
        </li>
        <li style={styles.item} onClick={() => setPage("products")}>
          Products
        </li>
        <li style={styles.item} onClick={() => setPage("orders")}>
          Orders
        </li>
        <li style={styles.item} onClick={() => setPage("stocks")}>
  Stocks
</li>
      </ul>
    </div>
  );
};

const styles = {
  sidebar: {
    width: "230px",
    background: "linear-gradient(to bottom, #10b981, #059669)",
    color: "white",
    height: "100vh",
    padding: "20px",
  },
  title: {
    marginBottom: "30px",
  },
  menu: {
    listStyle: "none",
    padding: 0,
  },
  item: {
    padding: "12px",
    borderRadius: "6px",
    cursor: "pointer",
    marginBottom: "10px",
  },
};

export default DashboardSidebar;