"use client";
import Link from "next/link";
import { useState, useEffect } from "react";

interface ItodoTask {
  $id: string;
  TaskName: string;
  TaskDetails: string;
}
export default function Home() {
    const [tasks, setTasks] = useState<ItodoTask[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
      const fetchTasks = async () => {
        try {
          const response = await fetch("/api/todolist");
          const data = await response.json();
          setTasks(data.documents);
        } catch (error) {
          console.error("Error fetching tasks", error);
        } finally {
          setLoading(false);
        }
      };

      fetchTasks();
    }, []);

    const handleDelete = async (id: string) => {
      try {
        await fetch(`/api/todolist/${id}`, {
          method: "DELETE",
        });
        setTasks((prevTasks) => prevTasks.filter((task) => task.$id !== id));
      } catch (error) {
        console.error("Error deleting task", error);
      }
    };

     if (loading) {
       return <div className="p-4">Loading...</div>;
     }

      if (tasks.length === 0) {
        return (
          <div className="p-4"> 
            <p className="text-gray-600 mt-4">No tasks for today. Enjoy your day!</p>
          </div>
        );
      }
  return (
    <div className="p-4">
      <h1 className="text-2xl font-bold "> Todays task</h1>
    
      <div className="flex flex-col items-center ">
        {tasks.map((task) => (
          <div key={task.$id} className="w-full bg-white rounded-lg shadow-sm p-4 mt-4">
            <h2 className="text-lg font-semibold mb-2">{task.TaskName}</h2>
            <p className="text-gray-600 mb-4">{task.TaskDetails}</p>
            <div className="flex gap-4 items-center justify-end">
              <Link href={`/edit/${task.$id}`}  className="bg-green-700 text-white py-2 px-4 rounded hover:bg-green-900">
                Edit
              </Link>
              <button onClick={()=> handleDelete(task.$id)} className="bg-blue-500 text-white py-2 px-4 rounded hover:bg-blue-600">
                Mark as Completed
              </button>
            </div>
          </div>
        ))}
      
      </div>
    </div>
  );
}
