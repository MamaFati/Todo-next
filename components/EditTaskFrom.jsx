// app/components/EditTaskForm.jsx
"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { FaEdit } from "react-icons/fa";

export default function EditTaskForm({ task }) {
  const router = useRouter();
  const id = task._id?.toString();
  const [open, setOpen] = useState(false);
  const [title, setTitle] = useState(task.title ?? "");
  const [description, setDescription] = useState(task.description ?? "");
  const [completed, setCompleted] = useState(Boolean(task.completed));
  const [priority, setPriority] = useState(task.priority ?? "Normal");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    setLoading(true);
    try {
      const body = { title, description, completed, priority };
      const res = await fetch(`/api/tasks`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });
      const data = await res.json();
      if (!res.ok) {
        alert(data?.error || "Update failed");
        setLoading(false);
        return;
      }
      setOpen(false);
      router.refresh(); // re-run server code to show updated list
    } catch (err) {
      console.error(err);
      alert("Network error");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div>
      <button
        onClick={() => setOpen((v) => !v)}
        className="flex items-center gap-1 px-3 py-1 bg-blue-500 text-white rounded-md hover:bg-blue-600 transition-colors font-medium"
        type="button"
        title="Edit"
      >
        <FaEdit />
        <span className="hidden sm:inline">Edit</span>
      </button>

      {open && (
        <form
          onSubmit={handleSubmit}
          className="mt-2 p-3 border rounded-md bg-white shadow-sm max-w-md"
        >
          <div className="mb-2">
            <label className="block text-xs font-medium">Title</label>
            <input
              className="w-full border rounded px-2 py-1 text-sm"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              required
            />
          </div>

          <div className="mb-2">
            <label className="block text-xs font-medium">Description</label>
            <textarea
              className="w-full border rounded px-2 py-1 text-sm"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              rows={2}
            />
          </div>

          <div className="flex gap-2 items-center mb-2">
            <label className="flex items-center gap-2 text-sm">
              <input
                type="checkbox"
                checked={completed}
                onChange={(e) => setCompleted(e.target.checked)}
              />
              Completed
            </label>

            <label className="text-sm">
              Priority
              <select
                value={priority}
                onChange={(e) => setPriority(e.target.value)}
                className="ml-2 border rounded px-1 py-0.5 text-sm"
              >
                <option>Normal</option>
                <option>High</option>
                <option>Medium</option>
                <option>Low</option>
              </select>
            </label>
          </div>

          <div className="flex gap-2">
            <button
              type="submit"
              disabled={loading}
              className="px-3 py-1 bg-green-500 text-white rounded hover:bg-green-600"
            >
              {loading ? "Saving..." : "Save"}
            </button>
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="px-3 py-1 bg-gray-200 rounded hover:bg-gray-300"
            >
              Cancel
            </button>
          </div>
        </form>
      )}
    </div>
  );
}
