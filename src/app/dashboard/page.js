"use client";

import { useEffect, useState } from "react";

export default function Dashboard() {
  const [data, setData] = useState([]);

  useEffect(() => {
    fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/profiles`, {
      credentials: "include",
      headers: {
        "X-API-Version": "1"
      },
      credentials: "include",
    })

      .then(res => res.json())
      .then(res => setData(res.data || []));
  }, []);

  return (
    <div>
      <h1>Dashboard</h1>
      {data.map((p, i) => (
        <p key={i}>{p.name} - {p.gender}</p>
      ))}
    </div>
  );
}