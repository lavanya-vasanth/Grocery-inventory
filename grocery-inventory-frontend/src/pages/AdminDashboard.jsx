import React, { useEffect, useState } from "react";

const AdminDashboard = () => {
  const [products, setProducts] = useState([]);
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    const storedProducts = JSON.parse(localStorage.getItem("products") || "[]");
    const storedOrders = JSON.parse(localStorage.getItem("orders") || "[]");

    setProducts(storedProducts);
    setOrders(storedOrders);
  }, []);

  const totalRevenue = orders.reduce(
    (sum, o) => sum + Number(o.total || 0),
    0
  );

  const totalSold = orders.reduce(
    (sum, o) => sum + Number(o.quantity || 0),
    0
  );

  return (
    <div>
      <h2 style={{ marginBottom: "20px" }}>Admin Dashboard</h2>

      <div style={styles.cards}>
        <div style={styles.card}>
          <h3>📦 Total Products</h3>
          <p>{products.length}</p>
        </div>

        <div style={styles.card}>
          <h3>🛒 Total Orders</h3>
          <p>{orders.length}</p>
        </div>

        <div style={styles.card}>
          <h3>💰 Revenue</h3>
          <p>₹ {totalRevenue}</p>
        </div>

        <div style={styles.card}>
          <h3>📊 Items Sold</h3>
          <p>{totalSold}</p>
        </div>
      </div>

      {/* TABLE */}
      <h3 style={{ marginTop: "30px" }}>Recent Orders</h3>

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
              <td colSpan="3">No Orders</td>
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
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit,minmax(200px,1fr))",
    gap: "20px",
  },

  card: {
    background: "white",
    padding: "20px",
    borderRadius: "10px",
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

export default AdminDashboard;