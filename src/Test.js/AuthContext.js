import React, { createContext, useContext, useState } from "react";
const AuthContext = createContext();

function AuthProvider({ children }) {
  const [user, setUser] = useState(null);

  const login = () => setUser({ isLoggedIn: true, name: "Alice" });
  const logout = () => setUser(null);

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}


function Navbar() {
  const { user, login, logout } = useContext(AuthContext);
  return (
    <div style={{ marginBottom: "20px" }}>
      {user ? (
        <button onClick={logout}>Log Out</button>
      ) : (
        <button onClick={login}>Log In</button>
      )}
    </div>
  );
}


function Dashboard() {
  const { user } = useContext(AuthContext);
  return (
    <h2 style={{ color: "lavender" }}>
      {user ? `Welcome, ${user.name} `: "Please log in"}
    </h2>
  );
}


export default function App() {
  return (
    <AuthProvider>
      <div style={{ textAlign: "center", padding: "20px" }}>
        <Navbar />
        <Dashboard />
      </div>
    </AuthProvider>
  );
}