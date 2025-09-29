import React, { useState } from "react";

const Quiz = () => {
  const questions = [
    { question: "How often do you feel stressed?", options: ["Rarely", "Sometimes", "Often", "Almost Always"] },
    { question: "How well do you sleep at night?", options: ["Very well", "Okay", "Not great", "Poorly"] },
    { question: "How connected do you feel with friends/family?", options: ["Very connected", "Somewhat", "Rarely", "Not at all"] },
    { question: "How often do you take breaks to relax?", options: ["Regularly", "Sometimes", "Rarely", "Never"] },
    { question: "How is your overall mood most of the time?", options: ["Happy/Calm", "Neutral", "Low", "Very Low"] },
  ];

  const [answers, setAnswers] = useState(Array(questions.length).fill(""));
  const [showResult, setShowResult] = useState(false);

  const handleChange = (qIndex, value) => {
    const newAnswers = [...answers];
    newAnswers[qIndex] = value;
    setAnswers(newAnswers);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (answers.every(a => a !== "")) setShowResult(true);
    else alert("Please answer all questions.");
  };

  const calculateResult = () => {
    const score = answers.reduce((acc, ans, i) => acc + questions[i].options.indexOf(ans), 0);
    if (score <= 5) return "🌞 You seem to be in a good mental state. Keep maintaining balance!";
    if (score <= 10) return "🌿 You’re doing okay, but take care of yourself.";
    if (score <= 15) return "💭 You might be feeling stressed, consider relaxing or talking with someone.";
    return "❤️ You seem to be struggling. Please take time for yourself and reach out for support.";
  };

  const handleRestart = () => {
    setAnswers(Array(questions.length).fill(""));
    setShowResult(false);
  };

  return (
    <div style={{ fontFamily: "Arial, sans-serif", padding: "20px", maxWidth: "500px", margin: "40px auto" }}>
      {!showResult ? (
        <form onSubmit={handleSubmit}>
          <h2>Mental Health Quiz</h2>
          {questions.map((q, idx) => (
            <div key={idx} style={{ marginBottom: "15px" }}>
              <p>{q.question}</p>
              <select
                value={answers[idx]}
                onChange={(e) => handleChange(idx, e.target.value)}
                style={{ padding: "8px", borderRadius: "5px", border: "1px solid #ccc", width: "100%" }}
              >
                <option value="">Select an option</option>
                {q.options.map((opt, i) => (
                  <option key={i} value={opt}>{opt}</option>
                ))}
              </select>
            </div>
          ))}
          <button type="submit" style={{ padding: "10px", borderRadius: "5px", border: "1px solid #ccc", cursor: "pointer", background: "#f9f9f9" }}>
            Submit
          </button>
        </form>
      ) : (
        <div>
          <h2>Your Result</h2>
          <p>{calculateResult()}</p>
          <button
            onClick={handleRestart}
            style={{ marginTop: "15px", padding: "8px", borderRadius: "5px", border: "1px solid #ccc", cursor: "pointer", background: "#f9f9f9" }}
          >
            Restart Quiz
          </button>
        </div>
      )}
    </div>
  );
};

export default Quiz;
