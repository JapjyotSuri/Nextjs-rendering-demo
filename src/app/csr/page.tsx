"use client";

import { useEffect, useState } from "react";

export default function CSRPage() {
  const [users, setUsers] = useState<any[]>([]);

  useEffect(() => {
    console.log("Fetching users");

    fetch("https://jsonplaceholder.typicode.com/users")
      .then((res) => res.json())
      .then(setUsers);
  }, []);

  return (
    <>
      <h1>CSR Page</h1>

      <p>
        Rendered at:
        {new Date().toLocaleTimeString()}
      </p>

      {users.map((user) => (
        <p key={user.id}>{user.name}</p>
      ))}
    </>
  );
}
