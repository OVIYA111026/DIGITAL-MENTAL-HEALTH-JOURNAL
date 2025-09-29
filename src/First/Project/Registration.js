// Registration.js
import React, { useState } from "react";
import { useNavigate } from "react-router-dom"; // 👈 IMPORT useNavigate

const Registration = () => {
  const [formData, setFormData] = useState({
    name: "",
    age: "",
    gender: "",
    email: "",
    password: "",
    confirmPassword: "",
    security: "",
  });

  const [message, setMessage] = useState("");
  const navigate = useNavigate(); // 👈 INITIALIZE useNavigate

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleRegister = (e) => {
    e.preventDefault();
    setMessage("Loading...........");

    // --- Validation Checks ---
    if (!formData.name || !formData.age || !formData.email || !formData.password) {
      setTimeout(() => {
        alert("Please fill all required fields");
        setMessage("");
      }, 2000);
      return;
    }

    if (!formData.email.includes("@")) {
      setTimeout(() => {
        alert("Invalid email format");
        setMessage("");
      }, 2000);
      return;
    }

    if (formData.password.length < 6) {
      setTimeout(() => {
        alert("Password must be at least 6 characters");
        setMessage("");
      }, 2000);
      return;
    }

    if (formData.password !== formData.confirmPassword) {
      setTimeout(() => {
        alert("Passwords do not match");
        setMessage("");
      }, 2000);
      return;
    }
    // -------------------------

    // Save user data (Note: In a real app, you'd hash the password)
    localStorage.setItem("mentalHealthUser", JSON.stringify(formData));

    setTimeout(() => {
      alert("✅ Registration Successful! You will now start the quiz.");
      setMessage("");
      
      // 🎯 FIX 1: Use navigate to redirect to the Quiz page
      navigate("/Quiz"); 
    }, 2000);
  };

  // 🎯 FIX 2: Update handleNavigate to use navigate hook and go to Quiz
  const handleNavigate = (e) => {
    e.preventDefault();
    navigate("/Quiz"); // navigate to the Quiz page
  };

  return (
    <>
      <div
        style={{
          backgroundColor: "lavender",
          textAlign: "center",
          padding: "20px",
          margin: "20px",
          borderRadius: "10px",
        }}
      >
        <h2>Register for Digital Mental Health Journal</h2>
        <form onSubmit={handleRegister}>
          <label>Full Name: </label>
          <input
            type="text"
            name="name"
            placeholder="Enter your full name"
            value={formData.name}
            onChange={handleChange}
          />
          <br /><br />

          <label>Age: </label>
          <input
            type="number"
            name="age"
            placeholder="Enter your age"
            value={formData.age}
            onChange={handleChange}
          />
          <br /><br />

          <label>Gender: </label>
          <select name="gender" value={formData.gender} onChange={handleChange}>
            <option value="">--Select--</option>
            <option value="Female">Female</option>
            <option value="Male">Male</option>
            <option value="Other">Other</option>
          </select>
          <br /><br />

          <label>Email: </label>
          <input
            type="text"
            name="email"
            placeholder="Enter your email"
            value={formData.email}
            onChange={handleChange}
          />
          <br /><br />

          <label>Password: </label>
          <input
            type="password"
            name="password"
            placeholder="Enter a password"
            value={formData.password}
            onChange={handleChange}
          />
          <br /><br />

          <label>Confirm Password: </label>
          <input
            type="password"
            name="confirmPassword"
            placeholder="Re-enter password"
            value={formData.confirmPassword}
            onChange={handleChange}
          />
          <br /><br />

          <label>Security Question: What’s your favorite color? </label>
          <input
            type="text"
            name="security"
            placeholder="Enter your answer"
            value={formData.security}
            onChange={handleChange}
          />
          <br /><br />

          <button type="submit">Register</button>
          
          {/* Note: The button below now also navigates to Quiz, but it 
              should ideally be part of the successful form submission */}
          <button onClick={handleNavigate}>NEXT</button>
          {message && <p>{message}</p>}
        </form>
      </div>

      <style>
        {`
          input, select {
            margin: 5px;
            padding: 8px;
            border-radius: 5px;
            border: 1px solid gray;
          }
          button {
            margin-top: 10px;
            padding: 8px 15px;
            background-color: teal;
            color: white;
            border: none;
            border-radius: 5px;
            cursor: pointer;
            margin-left: 10px; /* added space between buttons */
          }
          button:hover {
            background-color: darkcyan;
          }
        `}
      </style>
    </>
  );
};

export default Registration;