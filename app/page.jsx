"use client";

import { useEffect, useState } from "react";
import MemeCard from "./components/MemeCard";

export default function Home() {
  const [meme, setMeme] = useState(null);
  const [dark, setDark] = useState(false);

  async function loadMeme() {
    const res = await fetch("https://meme-api.com/gimme");
    const data = await res.json();
    setMeme(data);
  }

  // Load on start
  useEffect(() => {
    loadMeme();

    const savedTheme = localStorage.getItem("theme") || "light";

    if (savedTheme === "dark") {
      setDark(true);
      document.documentElement.classList.add("dark");
    } else {
      setDark(false);
      document.documentElement.classList.remove("dark");
    }
  }, []);

  // Toggle theme
  const toggleTheme = () => {
    console.log(dark, 123);
    const newTheme = !dark;
    setDark(newTheme);

    if (newTheme) {
      document.documentElement.classList.add("dark");
      localStorage.setItem("theme", "dark");
    } else {
      document.documentElement.classList.remove("dark");
      localStorage.setItem("theme", "light");
    }
  };

  const addFav = (m) => {
    const old = JSON.parse(localStorage.getItem("favorites") || "[]");
    localStorage.setItem("favorites", JSON.stringify([m, ...old]));
  };

  const addHistory = (m) => {
    const old = JSON.parse(localStorage.getItem("history") || "[]");
    localStorage.setItem("history", JSON.stringify([m, ...old]));
  };

  return (
    <main
      className={`min-h-screen px-5 py-6 flex flex-col items-center gap-6  ${
        dark ? "bg-gray-900" : "bg-gray-50"
      }`}
    >
      {/* TOP NAV */}
      <div className="w-full max-w-xl flex justify-between items-center">
        <div className="flex gap-5 text-blue-600 dark:text-blue-300 font-semibold">
          <a href="/favorites" className="hover:underline">
            Favorites
          </a>
          <a href="/history" className="hover:underline">
            History
          </a>
        </div>

        <button
          onClick={toggleTheme}
          className="px-3 py-1 bg-gray-800 dark:bg-gray-200 text-white dark:text-black rounded-md text-sm"
        >
          {dark ? "Light" : "Dark"} Mode
        </button>
      </div>

      {/* MEME CARD */}
      <div className="w-full max-w-xl">
        {meme && (
          <MemeCard meme={meme} addFav={addFav} addHistory={addHistory} />
        )}
      </div>

      {/* NEXT BUTTON */}
      <button
        onClick={loadMeme}
        className="px-5 py-3 bg-purple-600 hover:bg-purple-700 transition text-white rounded-lg shadow-md w-full max-w-xl"
      >
        Next Meme
      </button>
    </main>
  );
}
