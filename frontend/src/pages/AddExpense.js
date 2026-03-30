import { useState } from "react";
import API from "../services/api";

function AddExpense() {
  const [form, setForm] = useState({
    roomId: "",
    title: "",
    amount: "",
    dueDate: ""
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await API.post("/expenses/create", form);
      alert("Expense added successfully!");
    } catch (error) {
      console.log(error);
      alert("Error adding expense");
    }
  };

  return (
    <div style={styles.container}>
      <h2>Add Expense 💰</h2>

      <form onSubmit={handleSubmit}>
        <input name="roomId" placeholder="Room ID" onChange={handleChange} required />
        <input name="title" placeholder="Title" onChange={handleChange} required />
        <input name="amount" type="number" placeholder="Amount" onChange={handleChange} required />
        <input name="dueDate" type="date" onChange={handleChange} required />

        <button type="submit">Add Expense</button>
      </form>
    </div>
  );
}

const styles = {
  container: {
    textAlign: "center",
    marginTop: "50px"
  }
};

export default AddExpense;