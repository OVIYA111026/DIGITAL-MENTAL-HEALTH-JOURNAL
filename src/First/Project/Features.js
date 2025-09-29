import React from "react";

const Features = () => {
  return (
    <div style={styles.container}>
      <h2 style={styles.heading}>App Features</h2>
      <ul style={styles.list}>
        <li>📝 Daily Journaling – Write and reflect on your thoughts.</li>
        <li>📊 Mood Tracking – Track how you feel each day.</li>
        <li>💡 Guided Prompts – Get simple questions to help you write.</li>
        <li>🔒 Privacy – Your data stays private and safe.</li>
        <li>🌱 Progress View – See your growth over time.</li>
      </ul>
    </div>
  );
};

// --- Cozy Styling ---
const styles = {
  container: {
    background: "#fdf6f0", // cozy pastel peach
    padding: "25px",
    borderRadius: "10px",
    maxWidth: "500px",
    margin: "40px auto",
    fontFamily: "Arial, sans-serif",
    boxShadow: "0 3px 8px rgba(0,0,0,0.1)",
  },
  heading: {
    color: "#5c5470",
    marginBottom: "15px",
    textAlign: "center",
  },
  list: {
    lineHeight: "1.8",
    paddingLeft: "20px",
    color: "#444",
  },
};

export default Features;
