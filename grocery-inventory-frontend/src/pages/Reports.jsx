import React, { useEffect, useState } from "react";
import {
  PieChart,
  Pie,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
} from "recharts";

const Reports = () => {
  const [orders, setOrders] = useState([]);
  const [filter, setFilter] = useState("all");

  useEffect(() => {
    const data = JSON.parse(localStorage.getItem("orders") || "[]");
    setOrders(data);
  }, []);

  // ✅ FILTER LOGIC (simple demo)
  const filteredOrders =
    filter === "all"
      ? orders
      : orders.slice(0, Math.ceil(orders.length / 2)); // demo filter

  // ✅ CALCULATIONS
  const totalRevenue = filteredOrders.reduce(
    (sum, o) => sum + Number(o.total || 0),
    0
  );

  const totalOrders = filteredOrders.length;

  const totalItems = filteredOrders.reduce(
    (sum, o) => sum + Number(o.quantity || 0),
    0
  );

  // ✅ PIE DATA
  const pieData = [
    { name: "Revenue", value: totalRevenue },
    { name: "Orders", value: totalOrders },
    { name: "Items", value: totalItems },
  ];

  // ✅ BAR DATA (product wise)
  const barData = Object.values(
    filteredOrders.reduce((acc, order) => {
      if (!acc[order.name]) {
        acc[order.name] = { name: order.name, total: 0 };
      }
      acc[order.name].total += Number(order.total);
      return acc;
    }, {})
  );

  // ✅ GROWTH (simple)
  const growth = totalRevenue > 0 ? (totalRevenue / 1000).toFixed(2) : 0;

  return (
    <div>
      <h2>Reports</h2>

      {/* ===== FILTER ===== */}
      <div style={styles.filter}>
        <select
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
        >
          <option value="all">All</option>
          <option value="recent">Recent</option>
        </select>
      </div>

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
          <h3>📦 Items</h3>
          <p>{totalItems}</p>
        </div>

        <div style={styles.card}>
          <h3>📈 Growth</h3>
          <p>{growth}%</p>
        </div>
      </div>

      {/* ===== PIE CHART ===== */}
      <div style={styles.chartBox}>
        <h3>📊 Summary (Pie)</h3>

        <ResponsiveContainer width="100%" height={300}>
          <PieChart>
            <Pie data={pieData} dataKey="value" outerRadius={100} />
            <Tooltip />
          </PieChart>
        </ResponsiveContainer>
      </div>

      {/* ===== BAR CHART ===== */}
      <div style={styles.chartBox}>
        <h3>📊 Sales by Product</h3>

        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={barData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="name" />
            <YAxis />
            <Tooltip />
            <Bar dataKey="total" />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

const styles = {
  filter: {
    marginTop: "10px",
  },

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

  chartBox: {
    marginTop: "30px",
    background: "white",
    padding: "20px",
    borderRadius: "10px",
    boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
  },
};

export default Reports;