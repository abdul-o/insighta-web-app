"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function LoginPage() {
  const router = useRouter();
  const [username, setUsername] = useState("");

//   const handleLogin = async () => {
//     try {
//       // ✅ STEP 1: Get CSRF token FIRST
//       const csrfRes = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/csrf-token`, {
//         credentials: "include"
//       });

//       const data = await csrfRes.json();
//       const csrfToken = data.csrfToken;

//       // ✅ STEP 2: Use it AFTER it exists
//       const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/auth/login`, {
//         method: "POST",
//         headers: {
//           "Content-Type": "application/json",
//           "X-CSRF-Token": csrfToken
//         },
//         credentials: "include",
//         body: JSON.stringify({ username })
//       });

//       const result = await res.json();
//       if (result.status === "success") {
//   router.push("/dashboard");
// }


//     } catch (error) {
//       console.log("Login error:", error);
//     }
//   };

const handleLogin = async () => {
  try {
    // 1. Get CSRF token
    const csrfRes = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/csrf-token`, {
      credentials: "include"
    });

    const { csrfToken } = await csrfRes.json();

    // 2. Send login request
    const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/auth/login`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "X-CSRF-Token": csrfToken
      },
      credentials: "include",
      body: JSON.stringify({ username })
    });

    const result = await res.json();

    console.log("LOGIN RESPONSE:", result); // 🔥 IMPORTANT

    // 3. Check success
    if (res.ok && result.status === "success") {
      router.push("/dashboard");
    } else {
      alert(result.message || "Login failed");
    }

  } catch (error) {
    console.log("Login error:", error);
  }
};

  return (
    <div>
      <h1>Login</h1>
      <input
        value={username}
        onChange={(e) => setUsername(e.target.value)}
        placeholder="Enter username"
      />
      <button onClick={handleLogin}>Login</button>

      <button
  onClick={() => {

    window.location.href = `${process.env.NEXT_PUBLIC_API_URL}/auth/github`;
  }}
>
  Login with GitHub
</button>
    </div>
  );
}




