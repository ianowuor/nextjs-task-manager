"use client";

import React from "react";
import { Task } from "@/lib/api";

interface TaskCardProps {
  task: Task;
  onDelete: (id: number) => void;
  onToggle: (task: Task) => void;
}

export default function TaskCard({ task, onDelete, onToggle }: TaskCardProps) {
  return (
    <div className="border p-4 rounded shadow-sm flex flex-col justify-between">
      <div>
        <h2 className="font-semibold text-lg">{task.title}</h2>
        <p className="text-gray-600 text-sm mt-1">
          {task.description || "No description"}
        </p>
        <div className="text-xs text-gray-500 mt-2">
          Created: {new Date(task.created_at).toLocaleString()}
        </div>
      </div>

      <div className="mt-4 flex justify-between items-center">
        <span
          className={
            task.completed
              ? "text-green-600 text-sm font-medium"
              : "text-yellow-600 text-sm font-medium"
          }
        >
          {task.completed ? "Completed" : "Pending"}
        </span>

        <div className="flex gap-2">
          <button
            onClick={() => onToggle(task)}
            className="bg-gray-200 hover:bg-gray-300 px-2 py-1 rounded text-sm"
          >
            Toggle
          </button>

          <button
            onClick={() => onDelete(task.id)}
            className="bg-red-100 hover:bg-red-200 px-2 py-1 rounded text-sm text-red-600"
          >
            Delete
          </button>
        </div>
      </div>
    </div>
  );
}