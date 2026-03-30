"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import TaskCard from "@/components/dashboard/TaskCard";
import { getTasks, createTask, deleteTask, updateTask, Task, TaskCreate } from "@/lib/api";

export default function Dashboard() {
  const router = useRouter();
  const [tasks, setTasks] = useState<Task[]>([]);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const token = typeof window !== "undefined" ? localStorage.getItem("token") : null;

  async function loadTasks() {
    if (!token) {
      router.push("/login");
      return;
    }
    setLoading(true);
    try {
      const data = await getTasks(token);
      setTasks(data);
    } catch (err) {
      setError("Failed to load tasks");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => { loadTasks(); }, []);

  const handleLogout = () => {
    localStorage.removeItem("token");
    router.push("/login");
  };

  async function handleCreate() {
    if (!token || !title.trim()) return;
    try {
      await createTask(token, { title, description: description.trim(), completed: false });
      setTitle("");
      setDescription("");
      await loadTasks();
    } catch (err) { setError("Failed to create task"); }
  }

  async function handleUpdate(id: number, data: Partial<TaskCreate>) {
    if (!token) return;
    try {
      await updateTask(token, id, data);
      await loadTasks();
    } catch (err) { setError("Failed to update task"); }
  }

  async function toggleTask(task: Task) {
    await handleUpdate(task.id, { completed: !task.completed });
  }

  async function handleDelete(id: number) {
    if (!token) return;
    try {
      await deleteTask(token, id);
      await loadTasks();
    } catch (err) { setError("Failed to delete task"); }
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Navigation Header */}
      <nav className="bg-white border-b mb-8">
        <div className="max-w-6xl mx-auto px-6 py-4 flex justify-between items-center">
          <h1 className="text-2xl font-black text-blue-600 tracking-tight">TASKLY</h1>
          <button 
            onClick={handleLogout}
            className="text-sm font-medium text-gray-600 hover:text-red-600 transition-colors"
          >
            Logout
          </button>
        </div>
      </nav>

      <div className="max-w-6xl mx-auto px-6">
        {error && <div className="bg-red-50 border-l-4 border-red-500 text-red-700 p-4 mb-6 rounded shadow-sm">{error}</div>}

        {/* Create Task Form */}
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 mb-10">
          <h3 className="text-sm font-bold text-gray-400 uppercase mb-4 tracking-widest">New Task</h3>
          <div className="flex flex-col md:flex-row gap-3">
            <input
              className="flex-1 border-gray-200 border px-4 py-2 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none transition-all text-black"
              placeholder="What needs to be done?"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
            />
            <input
              className="flex-1 border-gray-200 border px-4 py-2 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none transition-all text-black"
              placeholder="Add details (optional)"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
            />
            <button
              onClick={handleCreate}
              disabled={!title.trim()}
              className="bg-blue-600 hover:bg-blue-700 disabled:bg-blue-300 text-white px-8 py-2 rounded-lg font-bold transition-all shadow-lg shadow-blue-200"
            >
              Add
            </button>
          </div>
        </div>

        {/* Task Grid */}
        {loading && tasks.length === 0 ? (
          <div className="flex justify-center py-20 text-gray-400">Loading your workspace...</div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 pb-20">
            {tasks.map((task) => (
              <TaskCard
                key={task.id}
                task={task}
                onDelete={handleDelete}
                onToggle={toggleTask}
                onUpdate={handleUpdate}
              />
            ))}
            {tasks.length === 0 && (
              <div className="col-span-full text-center py-20 bg-white rounded-xl border-2 border-dashed border-gray-200 text-gray-400">
                You're all caught up! Add a task to get started.
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}