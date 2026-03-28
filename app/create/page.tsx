"use client";
import { useRouter } from "next/navigation";
import { useState } from "react";

export default function Create() {
  const [formData, setFormData] = useState({
    TaskName: "",
    TaskDetails: "",
  });
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const route = useRouter();
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError(null);
    try {
      const response = await fetch("/api/todolist", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });
      if (!response.ok) {
        throw new Error("Failed to create task");
      }
      setFormData({ TaskName: "", TaskDetails: "" });
      route.push("/");
    } catch (error) {
      setError((error as Error).message);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="p-4">
      <h1 className="text-2xl font-bold mb-4">Create a new task</h1>
      <form className="bg-white   p-4">
        <div className="mb-4">
          <label
            htmlFor="title"
            className="block text-gray-700 font-semibold mb-2"
          >
            Task Title
          </label>
          <input
            type="text"
            id="title"
            name="TaskName"
            value={formData.TaskName}
            onChange={(e) =>
              setFormData({ ...formData, TaskName: e.target.value })
            }
            className="w-full border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring focus:border-blue-500"
            placeholder="Enter task title"
          />
        </div>
        <div className="mb-4">
          <label
            htmlFor="description"
            className="block text-gray-700 font-semibold mb-2"
          >
            Task Description
          </label>
          <textarea
            id="description"
            className="w-full border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring focus:border-blue-500"
            placeholder="Enter task description"
            name="TaskDetails"
            value={formData.TaskDetails}
            onChange={(e) =>
              setFormData({ ...formData, TaskDetails: e.target.value })
            }
          ></textarea>
        </div>
        <button
          type="submit"
          className="bg-blue-500 text-white py-2 px-4 rounded hover:bg-blue-600"
          onClick={handleSubmit}
          disabled={isLoading}
        >
          {isLoading ? "Creating" : "Create Task"}
        </button>
      </form>
    </div>
  );
}
