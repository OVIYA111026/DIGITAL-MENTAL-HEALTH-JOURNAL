
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom'; 

const Logging = () => {
  const [user, setUser] = useState("");
  const [psw, setPsw] = useState("");
  const [message, setMessage] = useState("");

  const navigate = useNavigate(); 

  const handleInput = (e) => {
    e.preventDefault();
    setMessage("Loading...........");

    const storedUser = JSON.parse(localStorage.getItem("mentalHealthUser"));

    setTimeout(() => {
      if (storedUser && user === storedUser.email && psw === storedUser.password) {
        alert("✅ Login Successful");
        setMessage("");

        navigate("/Quiz"); 
      } else {
        alert("❌ Login Failed. Check email/password or register first.");
        setMessage("");
      }
    }, 2000);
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
        <h2>Login to Digital Mental Health Journal</h2>
        <form onSubmit={handleInput}>
          <label>Email:</label>
          <input
            type="text"
            placeholder="Enter your email"
            value={user}
            onChange={(e) => setUser(e.target.value)}
          />
          <br /><br />

          <label>Password:</label>
          <input
            type="password"
            placeholder="Enter your password"
            value={psw}
            onChange={(e) => setPsw(e.target.value)}
          />
          <br /><br />

          <button type="submit">Login</button>
          {message && <p>{message}</p>}
        </form>
      </div>

      <style>
        {`
          /* ... your existing styles ... */
          input {
            margin: 5px;
            padding: 8px;
            border-radius: 5px;
            border: 1px solid gray;
          }
          button {
            margin-top: 10px;
            padding: 8px 15px;
            background-color: purple;
            color: white;
            border: none;
            border-radius: 5px;
            cursor: pointer;
          }
          button:hover {
            background-color: darkviolet;
          }
        `}
      </style>
    </>
  );
};

export default Logging;