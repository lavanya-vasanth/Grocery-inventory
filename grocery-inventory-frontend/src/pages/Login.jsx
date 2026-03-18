import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import Header from "../components/Header";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleLogin = () => {
    // Permanent Admin Credentials
    const defaultAdmin = {
      email: "admin@gmail.com",
      password: "admin123",
      role: "admin",
    };

    const storedUser = JSON.parse(localStorage.getItem("user"));

    // Admin Login
    if (email === defaultAdmin.email && password === defaultAdmin.password) {
      localStorage.setItem("isLoggedIn", "true");
      localStorage.setItem("role", "admin");
      navigate("/admin");
      return;
    }

    // Signup User Login
    if (
      storedUser &&
      email === storedUser.email &&
      password === storedUser.password
    ) {
      localStorage.setItem("isLoggedIn", "true");
      localStorage.setItem("role", "user");
      navigate("/dashboard");
      return;
    }

    alert("Invalid Credentials ❌");
  };

  return (
    <div style={styles.page}>
      <Header />

      <div style={styles.hero}>
        <div style={styles.card}>
          <h2 style={styles.title}>Login</h2>

          <input
            type="email"
            placeholder="Enter Email"
            style={styles.input}
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          <input
            type="password"
            placeholder="Enter Password"
            style={styles.input}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          <button style={styles.button} onClick={handleLogin}>
            Login
          </button>

          <p style={styles.linkText}>
            Don't have an account?{" "}
            <span style={styles.link} onClick={() => navigate("/signup")}>
              Sign Up
            </span>
          </p>
        </div>
      </div>
    </div>
  );
};

const styles = {
  page: {
    minHeight: "100vh",
    fontFamily: "Poppins, sans-serif",
  },

 hero: {
  height: "calc(100vh - 60px)",
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
  background: "linear-gradient(135deg, #e8fdf5, #d1fae5)",
},
  card: {
  width: "380px",
  background: "white",
  padding: "40px",
  borderRadius: "14px",
  boxShadow: "0 10px 30px rgba(0,0,0,0.15)",
  textAlign: "center",
},

  title: {
    marginBottom: "20px",
    fontSize: "28px",
    fontWeight: "600",
  },

  input: {
  width: "90%",
  padding: "12px",
  margin: "12px 0",
  borderRadius: "8px",
  border: "1px solid #d1d5db",
  fontSize: "14px",
},

  button: {
    width: "100%",
    padding: "12px",
    marginTop: "10px",
    background: "#10b981",
    color: "white",
    border: "none",
    borderRadius: "6px",
    fontSize: "16px",
    cursor: "pointer",
  },

  linkText: {
    marginTop: "15px",
    fontSize: "14px",
  },

  link: {
    color: "#10b981",
    cursor: "pointer",
    fontWeight: "600",
  },
};

export default Login;