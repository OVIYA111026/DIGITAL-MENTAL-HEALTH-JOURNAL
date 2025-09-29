import React, { useState } from "react";

const Feedback = () => {
  const [name, setName] = useState("");
  const [feedback, setFeedback] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (name && feedback) {
      setSubmitted(true);
    }
  };

  return (
    <div style={styles.container}>
      <h2 style={styles.heading}>Share Your Feedback</h2>
      {!submitted ? (
        <form onSubmit={handleSubmit} style={styles.form}>
          <input
            type="text"
            placeholder="Your Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            style={styles.input}
          />
          <textarea
            placeholder="Your Feedback"
            value={feedback}
            onChange={(e) => setFeedback(e.target.value)}
            style={styles.textarea}
          />
          <button type="submit" style={styles.button}>Submit</button>
        </form>
      ) : (
        <p style={styles.thankyou}>Thank you for your feedback, {name}!</p>
      )}
    </div>
  );
};

// --- Very Minimal Styling ---
const styles = {
  container: {
    background: "#f9f9f9",
    padding: "20px",
    borderRadius: "8px",
    maxWidth: "400px",
    margin: "30px auto",
    fontFamily: "Arial, sans-serif",
    boxShadow: "0 2px 6px rgba(0,0,0,0.1)",
    textAlign: "center",
  },
  heading: {
    marginBottom: "15px",
    color: "#333",
  },
  form: {
    display: "flex",
    flexDirection: "column",
    gap: "10px",
  },
  input: {
    padding: "8px",
    borderRadius: "5px",
    border: "1px solid #ccc",
  },
  textarea: {
    padding: "8px",
    borderRadius: "5px",
    border: "1px solid #ccc",
    minHeight: "70px",
  },
  button: {
    padding: "8px",
    border: "none",
    borderRadius: "5px",
    background: "#6c63ff",
    color: "white",
    cursor: "pointer",
  },
  thankyou: {
    color: "green",
    fontWeight: "bold",
  },
};

export default Feedback;
