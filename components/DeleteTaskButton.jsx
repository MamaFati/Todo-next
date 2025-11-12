// app/components/DeleteTaskButton.jsx
"use client";

import { useRouter } from "next/navigation";
import { FaTrash } from "react-icons/fa";

export default function DeleteTaskButton({ id }) {
  const router = useRouter();

  async function handleDelete() {
    if (!confirm("Delete this task?")) return;
    try {
      const res = await fetch(`/api/tasks/${id}`, { method: "DELETE" });
      const data = await res.json();
      if (!res.ok) {
        alert(data?.error || "Delete failed");
        return;
      }
      // refresh server UI (re-runs the server component)
      router.refresh();
    } catch (err) {
      console.error(err);
      alert("Network error");
    }
  }

  return (
    <button
      onClick={handleDelete}
      className="flex items-center gap-1 px-3 py-1 bg-red-500 text-white rounded-md hover:bg-red-600 transition-colors font-medium"
      title="Delete"
      type="button"
    >
      <FaTrash />
      <span className="hidden sm:inline">Delete</span>
    </button>
  );
}
