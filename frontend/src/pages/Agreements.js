// frontend/src/components/Agreements.js

import { useState, useEffect } from "react";
import API from "../services/api";

function Agreements() {
  const [agreements, setAgreements] = useState([]);
  const [title, setTitle] = useState("");
  const [message, setMessage] = useState("");

  const roomId = 515;         // ✅ constant roomId
  const currentUser = "guest"; // ✅ public mode

  useEffect(() => {
    fetchAgreements();
  }, []);

  // Fetch all agreements for the room
  const fetchAgreements = async () => {
    try {
      const res = await API.get(`/agreements/${roomId}`);
      setAgreements(res.data);
    } catch (err) {
      console.error("FETCH ERROR:", err);
      setMessage("Failed to load agreements ❌");
    }
  };

  // Add a new agreement
  const addAgreement = async (e) => {
    e.preventDefault();
    if (!title.trim()) return;

    try {
      await API.post("/agreements/create", {
        title,
        content: title,
        roomId
      });
      setMessage("Agreement Added Successfully ✅");
      setTitle("");
      fetchAgreements(); // refresh list
    } catch (err) {
      console.error("ADD ERROR:", err);
      setMessage("Failed to add agreement ❌");
    }
  };

  // Accept an agreement
  const acceptAgreement = async (id) => {
    try {
      await API.put(`/agreements/accept/${id}`);
      setMessage("Agreement Accepted ✅");
      fetchAgreements(); // refresh list
    } catch (err) {
      console.error("ACCEPT ERROR:", err);
      setMessage("Failed to accept ❌");
    }
  };

  return (
    <div style={styles.container}>
      <h1 style={styles.heading}>Agreements 📄</h1>

      {/* Status message */}
      {message && <p style={styles.message}>{message}</p>}

      {/* Add agreement form */}
      <form onSubmit={addAgreement} style={styles.form}>
        <input
          placeholder="Enter house rule..."
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          style={styles.input}
        />
        <button style={styles.button}>Add</button>
      </form>

      {/* Agreement list */}
      <div style={styles.grid}>
        {agreements.length === 0 ? (
          <p>No agreements yet</p>
        ) : (
          agreements.map((a) => (
            <div key={a._id} style={styles.card}>
              <h3>{a.title}</h3>
              <p>
                {a.acceptedBy.includes(currentUser) ? "Accepted ✅" : "Pending ❌"}
              </p>
              {!a.acceptedBy.includes(currentUser) && (
                <button
                  style={styles.acceptBtn}
                  onClick={() => acceptAgreement(a._id)}
                >
                  Accept
                </button>
              )}
            </div>
          ))
        )}
      </div>
    </div>
  );
}

// Styles
const styles = {
  container: { padding: "30px" },
  heading: { color: "#1e3a8a", marginBottom: "10px" },
  message: { marginBottom: "15px", fontWeight: "bold", color: "green" },
  form: { display: "flex", gap: "10px", marginBottom: "20px" },
  input: { padding: "12px", borderRadius: "8px", border: "1px solid #ccc", flex: 1 },
  button: {
    background: "#16a085",
    color: "white",
    padding: "12px 20px",
    border: "none",
    borderRadius: "8px",
    cursor: "pointer",
    fontWeight: "bold"
  },
  grid: { display: "flex", flexWrap: "wrap", gap: "20px" },
  card: {
    background: "white",
    padding: "20px",
    borderRadius: "12px",
    width: "250px",
    boxShadow: "0 4px 15px rgba(0,0,0,0.1)"
  },
  acceptBtn: {
    marginTop: "10px",
    background: "#3498db",
    color: "white",
    border: "none",
    padding: "10px",
    borderRadius: "6px",
    cursor: "pointer"
  }
};

export default Agreements;