import { useEffect, useState } from "react";
import API from "../services/api";

function Home() {
  const [user, setUser] = useState(null);
  const role = localStorage.getItem("role");

  // ✅ PROTECT ROUTE
  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) {
      window.location.href = "/login";
    }
  }, []);

  // ✅ FETCH USER ONLY
  useEffect(() => {
    fetchUser();
  }, []);

  const fetchUser = async () => {
    try {
      const res = await API.get("/auth/me");
      setUser(res.data);
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <div style={styles.container}>
      
      {/* HEADER */}
      <h1 style={styles.heading}>Dashboard 🏠</h1>

      {/* USER INFO */}
      {user && (
        <div style={styles.card}>
          <h2>Welcome, {user.name} 👋</h2>
          <p>Trust Score: ⭐ {user.trustScore}</p>
        </div>
      )}

      {/* ADMIN PANEL */}
      {role === "admin" && (
        <div style={styles.card}>
          <h3>Admin Panel 👑</h3>
          <p>You have admin access</p>
        </div>
      )}

      {/* INFO */}
      <div style={styles.card}>
        <h3>Quick Info</h3>
        <p>Go to Expenses to manage your bills 💰</p>
        <p>Go to Agreements to manage rules 📄</p>
        <p>Go to Disputes to raise issues ⚠️</p>
      </div>

    </div>
  );
}

const styles = {
  container: {
    padding: "20px"
  },
  heading: {
    color: "#1e3a8a",
    marginBottom: "20px"
  },
  card: {
    background: "white",
    padding: "20px",
    borderRadius: "10px",
    marginBottom: "20px",
    boxShadow: "0 2px 10px rgba(0,0,0,0.1)"
  }
};

export default Home;