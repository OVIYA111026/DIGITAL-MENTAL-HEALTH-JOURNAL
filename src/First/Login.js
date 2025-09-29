import React, { useState } from 'react';

const Login = () => {
  const [user, setUser] = useState("");
  const [psw, setPsw] = useState("");
  const [message, setMessage] = useState("");

  const handleInput = (e) => {
    e.preventDefault();
    setMessage("Loading...........");
    if (user === "kazama@gmail.com" && psw === "himawarichan") {
      setTimeout(() => {
        alert("✅ Login Successful");
        setMessage("");
      }, 2000);
    } else {
      setTimeout(() => {
        alert("❌ Login Failed");
        setMessage("");
      }, 2000);
    }
  };

  return (
    <>
      <div style={{ backgroundColor: "lavender", textAlign: "center", padding: "20px", margin: "20px", borderRadius: "10px" }}>
        <h2>Digital Mental Health Journal - Login</h2>
        <form onSubmit={handleInput}>
          <label>Email: </label>
          <input
            type="text"
            placeholder="Enter your email"
            value={user}
            onChange={(e) => setUser(e.target.value)}
          />
          <br /><br />
          <label>Password: </label>
          <input
            type="password"
            placeholder="Enter the password"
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
          .container {
            text-align: center;
            background-color: pink;
            padding: 20px;
            margin: 20px;
            border-radius: 10px;
            border-style: solid;
          }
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

export default Login;
