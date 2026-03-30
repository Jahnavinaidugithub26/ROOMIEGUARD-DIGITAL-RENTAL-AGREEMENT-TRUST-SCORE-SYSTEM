import { useState } from "react";
import API from "../services/api";

function Register() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: ""
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleRegister = async (e) => {
    e.preventDefault();

    try {
      await API.post("/auth/register", form);
      alert("Registered successfully!");
      window.location.href = "/login"; // redirect to login
    } catch (err) {
      alert(err.response?.data?.message || "Error registering");
    }
  };

  return (
    <div style={styles.container}>
      <div style={styles.content}>
        <h1 style={styles.title}>🏠 RoomieGuard</h1>
        <p style={styles.subtitle}>
          Create your account & start managing shared living smartly
        </p>

        <div style={styles.card}>
          <form onSubmit={handleRegister} style={styles.form}>
            
            <input
              type="text"
              name="name"
              value={form.name}
              placeholder="Full Name"
              onChange={handleChange}
              style={styles.input}
              required
            />

            <input
              type="email"
              name="email"
              value={form.email}
              placeholder="Email ID"
              onChange={handleChange}
              style={styles.input}
              required
            />

            <input
              type="password"
              name="password"
              value={form.password}
              placeholder="Password"
              onChange={handleChange}
              style={styles.input}
              required
            />

            <button type="submit" style={styles.button}>
              REGISTER
            </button>
          </form>

          <p style={styles.text}>
            Already have an account?{" "}
            <a href="/login" style={styles.link}>
              Login
            </a>
          </p>
        </div>
      </div>
    </div>
  );
}

const styles = {
  container: {
    height: "100vh",
    width: "100%",
    background: "linear-gradient(135deg, #f5f7fa, #c3cfe2)",
    display: "flex",
    justifyContent: "center",
    alignItems: "center"
  },
  content: {
    textAlign: "center",
    color: "#2c3e50"
  },
  title: {
    fontSize: "42px",
    fontWeight: "bold",
    marginBottom: "10px",
    color: "#1e3a8a"
  },
  subtitle: {
    color: "#1e40af",
    marginBottom: "30px"
  },
  card: {
    background: "white",
    padding: "40px",
    borderRadius: "15px",
    boxShadow: "0 10px 30px rgba(0,0,0,0.1)",
    width: "320px",
    margin: "auto"
  },
  form: {
    display: "flex",
    flexDirection: "column"
  },
  input: {
    padding: "12px",
    marginBottom: "15px",
    borderRadius: "6px",
    border: "1px solid #ddd",
    outline: "none",
    fontSize: "14px"
  },
  button: {
    padding: "12px",
    background: "#3498db",
    color: "white",
    border: "none",
    borderRadius: "6px",
    cursor: "pointer",
    fontWeight: "bold",
    fontSize: "16px"
  },
  text: {
    marginTop: "15px",
    color: "#1e40af",
    fontSize: "14px"
  },
  link: {
    color: "#1e3a8a",
    textDecoration: "none",
    fontWeight: "bold"
  }
};

export default Register;