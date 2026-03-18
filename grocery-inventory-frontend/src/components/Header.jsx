import { useNavigate } from "react-router-dom";

const Header = () => {
  const navigate = useNavigate();
  const isLoggedIn = localStorage.getItem("isLoggedIn");

  const handleLogout = () => {
    localStorage.removeItem("isLoggedIn");
    navigate("/");
  };

  const handleLogin = () => {
    navigate("/login"); // ✅ FIXED
  };

  return (
    <div style={styles.header}>
      <h2>Grocery Inventory</h2>

      {isLoggedIn ? (
        <button style={styles.btn} onClick={handleLogout}>
          Logout
        </button>
      ) : (
        <button style={styles.btn} onClick={handleLogin}>
          Login
        </button>
      )}
    </div>
  );
};

const styles = {
  header: {
    height: "60px",
    background: "#10b981",
    color: "white",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "0 20px",
  },

  btn: {
    background: "white",
    color: "#10b981",
    border: "none",
    padding: "6px 12px",
    borderRadius: "5px",
    cursor: "pointer",
  },
};

export default Header;