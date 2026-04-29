"use client";

import { useState } from "react";

export default function LoginPage() {
  const [username, setUsername] = useState("");

  const handleLogin = async () => {
    const res = await fetch("http://localhost:5000/auth/login", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      credentials: "include",
      body: JSON.stringify({ username })
    });

    const data = await res.json();

    console.log(data);
  };

  return (
    <div>
      <h1>Login</h1>
      <input
        placeholder="Enter username"
        value={username}
        onChange={(e) => setUsername(e.target.value)}
      />
      <button onClick={handleLogin}>Login</button>
    </div>
  );
}