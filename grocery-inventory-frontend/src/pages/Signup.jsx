import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import Header from "../components/Header";

const Signup = () => {
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [role, setRole] = useState("employee");

  const navigate = useNavigate();

  const handleSignup = () => {
    if (!fullName || !email || !password || !confirmPassword) {
      alert("Please fill all fields ⚠️");
      return;
    }

    if (password !== confirmPassword) {
      alert("Passwords do not match ❌");
      return;
    }

    const user = {
      fullName,
      email,
      password,
      role,
    };

    // Save user in localStorage
    localStorage.setItem("user", JSON.stringify(user));

    alert("Signup Successful ✅");
    navigate("/");
  };

  return (
    <div style={styles.page}>
      <Header />

      <div style={styles.hero}>
        <div style={styles.card}>
          <h2 style={styles.title}>Sign Up</h2>

          <input
            type="text"
            placeholder="Full Name"
            style={styles.input}
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
          />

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

          <input
            type="password"
            placeholder="Confirm Password"
            style={styles.input}
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
          />

          <select
            style={styles.input}
            value={role}
            onChange={(e) => setRole(e.target.value)}
          >
            <option value="employee">Employee</option>
            <option value="admin">Admin</option>
          </select>

          <button style={styles.button} onClick={handleSignup}>
            Sign Up
          </button>

          <p style={styles.linkText}>
            Already have an account?{" "}
            <span style={styles.link} onClick={() => navigate("/")}>
              Login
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
    padding: "35px",
    borderRadius: "12px",
    boxShadow: "0 10px 25px rgba(0,0,0,0.15)",
    textAlign: "center",
  },

  title: {
    marginBottom: "20px",
    fontSize: "28px",
    fontWeight: "600",
  },

  input: {
  width: "85%",
  padding: "12px",
  margin: "12px auto",
  borderRadius: "8px",
  border: "2px solid #d1d5db",
  fontSize: "14px",
  display: "block",
  outline: "none",
  transition: "0.3s",
  boxShadow: "0 2px 5px rgba(0,0,0,0.05)"
},

  button: {
    width: "85%",
    padding: "10px",
    marginTop: "10px",
    background: "#10b981",
    color: "white",
    border: "none",
    borderRadius: "6px",
    cursor: "pointer",
    fontSize: "15px",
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

export default Signup;