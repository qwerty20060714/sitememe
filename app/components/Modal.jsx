"use client";

export default function Modal({ visible, onClose, image }) {
  if (!visible) return null;

  return (
    <div
      onClick={onClose}
      className="fixed inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center z-50"
    >
      <img
        src={image}
        className="max-w-[90vw] max-h-[90vh] rounded-xl shadow-xl object-contain"
        alt=""
      />
    </div>
  );
}
