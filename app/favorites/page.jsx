"use client";

import { useEffect, useState } from "react";

export default function Favorites() {
  const [list, setList] = useState([]);

  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("favorites") || "[]");
    setList(saved);
  }, []);

  return (
    <div className="p-5 max-w-xl mx-auto">
      <h1 className="text-2xl font-bold mb-4">Favorites</h1>

      {list.length === 0 && <p>No favorites yet.</p>}

      <div className="space-y-5">
        {list.map((m, i) => (
          <div key={i} className="bg-gray-200 dark:bg-gray-800 p-3 rounded">
            <h2 className="font-semibold">{m.title}</h2>
            <img src={m.url} className="rounded mt-2" />
          </div>
        ))}
      </div>
    </div>
  );
}
