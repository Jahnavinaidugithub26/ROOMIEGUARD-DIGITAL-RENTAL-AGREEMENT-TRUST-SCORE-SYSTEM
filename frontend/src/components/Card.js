import API from "../services/api";

function Card({ exp, refresh }) {

  const handlePay = async () => {
    try {
      await API.put(`/expenses/pay/${exp._id}`);
      alert("Paid successfully");
      refresh(); // reload data
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div style={styles.card}>
      <h3>{exp.title}</h3>
      <p>₹{exp.amount}</p>
      <p>Status: {exp.isPaid ? "Paid ✅" : "Pending ❌"}</p>

      {!exp.isPaid && (
        <button onClick={handlePay}>Pay Now</button>
      )}
    </div>
  );
}

const styles = {
  card: {
    background: "white",
    padding: "20px",
    margin: "10px",
    borderRadius: "10px",
    boxShadow: "0 2px 10px rgba(0,0,0,0.1)"
  }
};

export default Card;