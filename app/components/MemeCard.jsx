"use client";
import { useState } from "react";
import Modal from "./Modal";

export default function MemeCard({ meme, addFav, addHistory }) {
  const [open, setOpen] = useState(false);

  return (
    <>
      <div className="w-full bg-white dark:bg-gray-800 p-5 rounded-xl shadow-md border border-gray-200 dark:border-gray-700">
        <h2 className="text-xl font-bold mb-3 text-gray-900 dark:text-gray-100">
          {meme.title}
        </h2>

        {/* IMAGE */}
        <img
          src={meme.url}
          className="w-full rounded-lg shadow-md cursor-pointer object-contain max-h-[450px] bg-black/10"
          onClick={() => setOpen(true)}
          alt="meme"
        />

        {/* BUTTON ROW */}
        <div className="flex justify-between mt-4">
          <button
            onClick={() => addFav(meme)}
            className="px-4 py-2 bg-blue-600 text-white rounded-lg shadow hover:bg-blue-700"
          >
            Favorite
          </button>

          <button
            onClick={() => addHistory(meme)}
            className="px-4 py-2 bg-green-600 text-white rounded-lg shadow hover:bg-green-700"
          >
            Save History
          </button>
        </div>
      </div>

      {/* Modal */}
      <Modal visible={open} image={meme.url} onClose={() => setOpen(false)} />
    </>
  );
}
