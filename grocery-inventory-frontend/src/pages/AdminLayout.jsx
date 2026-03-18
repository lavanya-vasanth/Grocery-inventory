import React from "react";
import { useNavigate, Outlet } from "react-router-dom";
import Header from "../components/Header";

const AdminLayout = () => {
  const navigate = useNavigate();

  return (
    <div>
      {/* ✅ TOP HEADER */}
      <Header />

      <div style={styles.container}>
        {/* ✅ SIDEBAR */}
        <div style={styles.sidebar}>
          <h2 style={styles.title}>Admin Panel</h2>

          <p style={styles.link} onClick={() => navigate("/admin")}>
            Dashboard
          </p>

          <p style={styles.link} onClick={() => navigate("/admin/sales")}>
            Sales
          </p>

          <p style={styles.link} onClick={() => navigate("/admin/reports")}>
            Reports
          </p>
        </div>

        {/* ✅ PAGE CONTENT (VERY IMPORTANT) */}
        <div style={styles.content}>
          <Outlet />
        </div>
      </div>
    </div>
  );
};

const styles = {
  container: {
    display: "flex",
  },

  sidebar: {
    width: "220px",
    background: "linear-gradient(#10b981,#059669)",
    color: "white",
    padding: "20px",
    height: "calc(100vh - 60px)",
  },

  title: {
    marginBottom: "20px",
  },

  link: {
    cursor: "pointer",
    margin: "12px 0",
    fontSize: "16px",
  },

  content: {
    flex: 1,
    padding: "30px",
    background: "#f4f6f8",
    minHeight: "calc(100vh - 60px)",
  },
};

export default AdminLayout;