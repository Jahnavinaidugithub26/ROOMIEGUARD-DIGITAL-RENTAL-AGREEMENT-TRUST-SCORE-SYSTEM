import { useState, useEffect } from "react";
import API from "../services/api";

function Disputes() {
  const [disputes, setDisputes] = useState([]);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [message, setMessage] = useState("");

  const roomId = 515; // ✅ FIXED (no localStorage)

  // ✅ Load disputes
  useEffect(() => {
    fetchDisputes();
  }, []);

  const fetchDisputes = async () => {
    try {
      const res = await API.get(`/disputes/${roomId}`);
      setDisputes(res.data);
    } catch (err) {
      console.error(err);
      setMessage("Failed to load disputes ❌");
    }
  };

  // ✅ Add dispute
  const addDispute = async (e) => {
    e.preventDefault();

    if (!title.trim() || !description.trim()) {
      setMessage("All fields are required ❌");
      return;
    }

    try {
      await API.post("/disputes/raise", {
        title,
        description,
        roomId
      });

      setMessage("Dispute Added Successfully ⚠️");
      setTitle("");
      setDescription("");
      fetchDisputes();
    } catch (err) {
      console.error(err);
      setMessage("Failed to add dispute ❌");
    }
  };

  // ✅ Resolve dispute
  const resolveDispute = async (id) => {
    try {
      await API.put(`/disputes/resolve/${id}`);
      setMessage("Dispute Resolved ✅");
      fetchDisputes();
    } catch (err) {
      console.error(err);
      setMessage("Failed to resolve ❌");
    }
  };

  // ✅ Auto-hide message
  useEffect(() => {
    if (message) {
      const timer = setTimeout(() => setMessage(""), 3000);
      return () => clearTimeout(timer);
    }
  }, [message]);

  return (
    <div style={styles.container}>
      <h1 style={styles.heading}>Disputes ⚠️</h1>

      {/* Message */}
      {message && <p style={styles.message}>{message}</p>}

      {/* Form */}
      <form onSubmit={addDispute} style={styles.form}>
        <input
          placeholder="Enter title..."
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          style={styles.input}
        />

        <input
          placeholder="Enter description..."
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          style={styles.input}
        />

        <button style={styles.button}>Add</button>
      </form>

      {/* List */}
      <div style={styles.grid}>
        {disputes.length === 0 ? (
          <p>No disputes yet</p>
        ) : (
          disputes.map((d) => (
            <div key={d._id} style={styles.card}>
              <h3>{d.title}</h3>
              <p>{d.description}</p>
              <p>Status: {d.status}</p>

              {d.status !== "Resolved" && (
                <button
                  style={styles.resolveBtn}
                  onClick={() => resolveDispute(d._id)}
                >
                  Resolve
                </button>
              )}
            </div>
          ))
        )}
      </div>
    </div>
  );
}

// 🎨 Styles
const styles = {
  container: { padding: "30px" },
  heading: { color: "#1e3a8a", marginBottom: "10px" },
  message: {
    marginBottom: "15px",
    fontWeight: "bold",
    color: "orange"
  },
  form: {
    display: "flex",
    flexDirection: "column",
    gap: "10px",
    marginBottom: "20px",
    maxWidth: "400px"
  },
  input: {
    padding: "12px",
    borderRadius: "8px",
    border: "1px solid #ccc"
  },
  button: {
    background: "#e67e22",
    color: "white",
    padding: "12px",
    border: "none",
    borderRadius: "8px",
    cursor: "pointer",
    fontWeight: "bold"
  },
  grid: {
    display: "flex",
    flexWrap: "wrap",
    gap: "20px"
  },
  card: {
    background: "white",
    padding: "20px",
    borderRadius: "12px",
    width: "250px",
    boxShadow: "0 4px 15px rgba(0,0,0,0.1)"
  },
  resolveBtn: {
    marginTop: "10px",
    background: "#27ae60",
    color: "white",
    border: "none",
    padding: "10px",
    borderRadius: "6px",
    cursor: "pointer"
  }
};

export default Disputes;