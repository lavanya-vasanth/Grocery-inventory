import React, { useEffect, useState } from "react";

const Sales = () => {
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    setOrders(JSON.parse(localStorage.getItem("orders") || "[]"));
  }, []);

  // ✅ Calculations
  const totalRevenue = orders.reduce(
    (sum, o) => sum + Number(o.total || 0),
    0
  );

  const totalOrders = orders.length;

  const totalItems = orders.reduce(
    (sum, o) => sum + Number(o.quantity || 0),
    0
  );

  return (
    <div>
      <h2>Sales</h2>

      {/* ===== CARDS ===== */}
      <div style={styles.cards}>
        <div style={styles.card}>
          <h3>💰 Revenue</h3>
          <p>₹ {totalRevenue}</p>
        </div>

        <div style={styles.card}>
          <h3>🛒 Orders</h3>
          <p>{totalOrders}</p>
        </div>

        <div style={styles.card}>
          <h3>📦 Items Sold</h3>
          <p>{totalItems}</p>
        </div>
      </div>

      {/* ===== TABLE ===== */}
      <h3 style={{ marginTop: "30px" }}>Sales Details</h3>

      <table style={styles.table}>
        <thead>
          <tr>
            <th>Product</th>
            <th>Qty</th>
            <th>Total</th>
          </tr>
        </thead>

        <tbody>
          {orders.length === 0 ? (
            <tr>
              <td colSpan="3">No data</td>
            </tr>
          ) : (
            orders.map((o, i) => (
              <tr key={i}>
                <td>{o.name}</td>
                <td>{o.quantity}</td>
                <td>₹ {o.total}</td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
};

const styles = {
  cards: {
    display: "flex",
    gap: "20px",
    marginTop: "20px",
  },

  card: {
    background: "white",
    padding: "20px",
    borderRadius: "10px",
    flex: 1,
    textAlign: "center",
    boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
  },

  table: {
    width: "100%",
    marginTop: "15px",
    background: "white",
    borderCollapse: "collapse",
  },
};

export default Sales;