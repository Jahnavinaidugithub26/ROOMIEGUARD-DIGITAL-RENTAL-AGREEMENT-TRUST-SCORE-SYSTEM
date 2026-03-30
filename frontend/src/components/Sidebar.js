import { Link } from "react-router-dom";

function Sidebar() {
  return (
    <div style={styles.sidebar}>
      <h2 style={styles.logo}>🏠 RoomieGuard</h2>

      <Link to="/" style={styles.link}>Dashboard</Link>
      <Link to="/expenses" style={styles.link}>Expenses</Link>
      <Link to="/agreements" style={styles.link}>Agreements</Link>
      <Link to="/disputes" style={styles.link}>Disputes</Link>

      <button style={styles.logout} onClick={() => {
        localStorage.clear();
        window.location.href = "/login";
      }}>
        Logout
      </button>
    </div>
  );
}

const styles = {
  sidebar: {
    width: "220px",
    height: "100vh",
    background: "#1e3a8a",
    color: "white",
    padding: "20px",
    display: "flex",
    flexDirection: "column"
  },
  logo: {
    marginBottom: "30px"
  },
  link: {
    color: "white",
    textDecoration: "none",
    margin: "10px 0"
  },
  logout: {
    marginTop: "auto",
    padding: "10px",
    background: "#ef4444",
    color: "white",
    border: "none",
    borderRadius: "5px",
    cursor: "pointer"
  }
};

export default Sidebar;