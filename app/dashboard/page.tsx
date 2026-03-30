"use client";

import { useEffect, useState } from "react";
import TaskCard from "@/components/dashboard/TaskCard";
import { getTasks, createTask, deleteTask, Task } from "@/lib/api";

export default function Dashboard() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [title, setTitle] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const token =
    typeof window !== "undefined"
      ? localStorage.getItem("token")
      : null;

  // Load all tasks
  async function loadTasks() {
    if (!token) return;
    setLoading(true);
    setError(null);

    try {
      const data = await getTasks(token);
      setTasks(data);
    } catch (err) {
      console.error("Failed to load tasks", err);
      setError("Failed to load tasks");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadTasks();
  }, []);

  // Create a new task
  async function handleCreate() {
    if (!token || !title.trim()) return;

    setLoading(true);
    setError(null);

    try {
      await createTask(token, {
        title,
        description: "",
        completed: false,
      });

      setTitle("");
      await loadTasks();
    } catch (err) {
      console.error("Failed to create task", err);
      setError("Failed to create task");
    } finally {
      setLoading(false);
    }
  }

  // Toggle task completion
  async function toggleTask(task: Task) {
    if (!token) return;

    setLoading(true);
    setError(null);

    try {
      await fetch(`${process.env.NEXT_PUBLIC_API_URL}/tasks/${task.id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          completed: !task.completed,
        }),
      });

      await loadTasks();
    } catch (err) {
      console.error("Failed to toggle task", err);
      setError("Failed to toggle task");
    } finally {
      setLoading(false);
    }
  }

  // Delete a task
  async function handleDelete(id: number) {
    if (!token) return;

    setLoading(true);
    setError(null);

    try {
      await deleteTask(token, id);
      await loadTasks();
    } catch (err) {
      console.error("Failed to delete task", err);
      setError("Failed to delete task");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="max-w-6xl mx-auto p-6">
      {/* Header */}
      <h1 className="text-3xl font-bold mb-6">Task Dashboard</h1>

      {/* Error */}
      {error && (
        <div className="bg-red-100 text-red-700 p-3 mb-4 rounded">
          {error}
        </div>
      )}

      {/* Create Task */}
      <div className="flex gap-2 mb-6">
        <input
          className="border px-3 py-2 rounded w-full"
          placeholder="Task title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        <button
          onClick={handleCreate}
          className="bg-blue-600 text-white px-4 py-2 rounded"
        >
          Add Task
        </button>
      </div>

      {/* Loading State */}
      {loading && (
        <div className="text-gray-500 mb-4">Loading tasks...</div>
      )}

      {/* Task List */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {tasks.map((task) => (
          <TaskCard
            key={task.id}
            task={task}
            onDelete={handleDelete}
            onToggle={toggleTask}
          />
        ))}

        {tasks.length === 0 && !loading && (
          <div className="text-gray-500 col-span-full text-center">
            No tasks yet. Add a new task above.
          </div>
        )}
      </div>
    </div>
  );
}