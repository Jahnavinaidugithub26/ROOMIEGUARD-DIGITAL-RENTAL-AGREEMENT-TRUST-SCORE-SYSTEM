import { useEffect, useState } from "react";
import API from "../services/api";
import {
  PieChart, Pie, Cell, Tooltip, Legend
} from "recharts";

function Expenses() {
  const [expenses, setExpenses] = useState([]);
  const [message, setMessage] = useState("");
  const [user, setUser] = useState(null);

  const [form, setForm] = useState({
    roomId: 515,
    title: "",
    amount: "",
    dueDate: ""
  });

  useEffect(() => {
    fetchExpenses();
    fetchUser();
  }, []);

  const fetchExpenses = async () => {
    try {
      const res = await API.get("/expenses/515");
      setExpenses(res.data);
    } catch (err) {
      console.log(err);
    }
  };

  const fetchUser = async () => {
    try {
      const res = await API.get("/auth/me");
      setUser(res.data);
    } catch (err) {
      console.log(err);
    }
  };

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await API.post("/expenses/create", form);
      fetchExpenses();
    } catch (err) {
      console.log(err);
    }
  };

  // 🔥 PAY FUNCTION (FIXED)
  const handlePay = async (id) => {
    try {
      const res = await API.put(`/expenses/pay/${id}`);

      setMessage(res.data.message);

      // update UI instantly
      setExpenses((prev) =>
        prev.map((e) =>
          e._id === id
            ? { ...e, amount: res.data.remainingAmount }
            : e
        )
      );

    } catch (err) {
      setMessage(err.response?.data?.message || "Payment failed ❌");
    }
  };

  // ✅ CALCULATIONS
  const total = expenses.reduce((sum, e) => sum + e.amount, 0);

  return (
    <div style={{ padding: "20px" }}>
      <h1 style={{ color: "#1e3a8a" }}>Expenses Dashboard 💰</h1>

      {/* MESSAGE */}
      {message && <p style={{ color: "green" }}>{message}</p>}

      {/* TRUST SCORE */}
      {user && (
        <div style={styles.trustCard}>
          <h2>⭐ Trust Score</h2>
          <h1>{user.trustScore}</h1>
        </div>
      )}

      {/* SUMMARY */}
      <div style={styles.summary}>
        <div style={styles.box}>Total Remaining: ₹{total}</div>
      </div>

      {/* CHART */}
      <PieChart width={300} height={300}>
        <Pie data={[{ name: "Remaining", value: total }]} dataKey="value">
          <Cell />
        </Pie>
        <Tooltip />
        <Legend />
      </PieChart>

      {/* FORM */}
      <form onSubmit={handleSubmit} style={styles.formCard}>
  <h2 style={styles.formTitle}>Add Expense</h2>

  <input
    name="roomId"
    value="515"
    readOnly
    style={styles.input}
  />

  <input
    name="title"
    placeholder="Enter expense title"
    onChange={handleChange}
    style={styles.input}
    required
  />

  <input
    name="amount"
    type="number"
    placeholder="Enter amount"
    onChange={handleChange}
    style={styles.input}
    required
  />

  <input
    name="dueDate"
    type="date"
    onChange={handleChange}
    style={styles.input}
    required
  />

  <button type="submit" style={styles.button}>
    Add Expense
  </button>
</form>

      {/* CARDS */}
      <div style={styles.grid}>
        {expenses.map((exp) => (
          <div key={exp._id} style={styles.card}>
            <h3>{exp.title}</h3>
            <p>Remaining: ₹{exp.amount}</p>

            {/* 🔥 ALWAYS SHOW BUTTON */}
            <button
              onClick={() => handlePay(exp._id)}
              style={{
                padding: "10px",
                background: "#16a085",
                color: "white",
                border: "none",
                borderRadius: "6px",
                cursor: "pointer"
              }}
            >
              Pay My Share 💳
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

const styles = {
  trustCard: {
    background: "#1e3a8a",
    color: "white",
    padding: "20px",
    borderRadius: "10px",
    marginBottom: "20px"
  },
  summary: {
    display: "flex",
    gap: "20px",
    marginBottom: "20px"
  },
  box: {
    background: "white",
    padding: "15px",
    borderRadius: "10px",
    boxShadow: "0 2px 10px rgba(0,0,0,0.1)"
  },
  formCard: {
  background: "white",
  padding: "25px",
  borderRadius: "15px",
  boxShadow: "0 5px 20px rgba(0,0,0,0.1)",
  width: "350px",
  display: "flex",
  flexDirection: "column",
  gap: "15px",
  marginBottom: "30px"
},

formTitle: {
  textAlign: "center",
  color: "#1e3a8a",
  marginBottom: "10px"
},

input: {
  padding: "12px",
  borderRadius: "8px",
  border: "1px solid #ccc",
  fontSize: "14px",
  outline: "none"
},

button: {
  background: "#1e3a8a",
  color: "white",
  padding: "12px",
  border: "none",
  borderRadius: "8px",
  cursor: "pointer",
  fontWeight: "bold"
},
  grid: {
    display: "flex",
    gap: "20px",
    flexWrap: "wrap"
  },
  card: {
    background: "white",
    padding: "20px",
    borderRadius: "10px",
    width: "200px",
    boxShadow: "0 2px 10px rgba(0,0,0,0.1)"
  }
};

export default Expenses;