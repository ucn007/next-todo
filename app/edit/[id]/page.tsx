"use client";

import { useState, useEffect, use } from "react";
import { useRouter } from "next/navigation";
export default function Edit({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = use(params); // ✅ FIX 1

  const [formData, setFormData] = useState({
    TaskName: "",
    TaskDetails: "",
  });

  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const route = useRouter();
  // ✅ FETCH TASK (GET)
  useEffect(() => {
    if (!id) return;

    const fetchTask = async () => {
      try {
        const response = await fetch(`/api/todolist/${id}`); // ✅ GET (default)

        if (!response.ok) {
          throw new Error("Failed to fetch task");
        }
       
        const data = await response.json();
       
        setFormData({
          TaskName: data.TaskName,
          TaskDetails: data.TaskDetails,
        });
        
      } catch (error) {
        console.error("Error fetching task", error);
      }
    };

    fetchTask();
  }, [id]); // ✅ FIX 2

  // ✅ UPDATE TASK (PUT)
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    setIsLoading(true);
    setError(null);
  

    try {
      const response = await fetch(`/api/todolist/${id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      if (!response.ok) {
        throw new Error("Failed to update task");
      }

      route.push("/");
    } catch (error) {
      setError((error as Error).message);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="p-4">
      <h1 className="text-2xl font-bold mb-4">Update task</h1>

      {error && <p className="text-red-500">{error}</p>}

      <form onSubmit={handleSubmit} className="bg-white p-4">
        <div className="mb-4">
          <label className="block text-gray-700 font-semibold mb-2">
            Task Title
          </label>
          <input
            type="text"
            value={formData.TaskName}
            onChange={(e) =>
              setFormData({ ...formData, TaskName: e.target.value })
            }
            className="w-full border px-3 py-2"
            placeholder="Enter task title"
          />
        </div>

        <div className="mb-4">
          <label className="block text-gray-700 font-semibold mb-2">
            Task Description
          </label>
          <textarea
            value={formData.TaskDetails}
            onChange={(e) =>
              setFormData({ ...formData, TaskDetails: e.target.value })
            }
            className="w-full border px-3 py-2"
            placeholder="Enter task description"
          />
        </div>

        <button
          type="submit"
          disabled={isLoading}
          className="bg-blue-500 text-white py-2 px-4 rounded"
        >
          {isLoading ? "Updating..." : "Update Task"}
        </button>
      </form>
    </div>
  );
}