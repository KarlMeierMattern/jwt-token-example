import React, { useState } from "react";
import axios from "axios";

function App() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [token, setToken] = useState("");
  const [message, setMessage] = useState("");

  const login = async () => {
    try {
      const response = await axios.post("http://localhost:3000/login", {
        username,
        password,
      });
      setToken(response.data.token);
      setMessage("Logged in successfully!");
    } catch (error) {
      setMessage("Login failed!");
    }
  };

  const getProtected = async () => {
    try {
      const response = await axios.get("http://localhost:3000/protected", {
        headers: { Authorization: `Bearer ${token}` },
      });
      setMessage(response.data.message);
    } catch (error) {
      setMessage("Access denied!");
    }
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>Login</h2>
      <input
        type="text"
        placeholder="Username"
        value={username}
        onChange={(e) => setUsername(e.target.value)}
      />
      <input
        type="password"
        placeholder="Password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />
      <button onClick={login}>Login</button>

      <h2>Protected Data</h2>
      <button onClick={getProtected}>Get Protected Data</button>

      <pre>{message}</pre>
    </div>
  );
}

export default App;
