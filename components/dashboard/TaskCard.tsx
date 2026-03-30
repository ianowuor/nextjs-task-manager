"use client";

import React, { useState } from "react";
import { Task, TaskCreate } from "@/lib/api";

interface TaskCardProps {
  task: Task;
  onDelete: (id: number) => void;
  onToggle: (task: Task) => void;
  onUpdate: (id: number, data: Partial<TaskCreate>) => Promise<void>;
}

export default function TaskCard({ task, onDelete, onToggle, onUpdate }: TaskCardProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [editTitle, setEditTitle] = useState(task.title);
  const [editDesc, setEditDesc] = useState(task.description || "");

  const handleSave = async () => {
    await onUpdate(task.id, { title: editTitle, description: editDesc });
    setIsEditing(false);
  };

  return (
    <div className={`border p-5 rounded-xl shadow-sm flex flex-col justify-between transition-all ${task.completed ? 'bg-gray-50 border-gray-200' : 'bg-white border-blue-100 shadow-md'}`}>
      {isEditing ? (
        <div className="space-y-2">
          <input 
            className="w-full border rounded px-2 py-1 text-sm font-semibold text-black"
            value={editTitle}
            onChange={(e) => setEditTitle(e.target.value)}
          />
          <textarea 
            className="w-full border rounded px-2 py-1 text-sm text-black"
            value={editDesc}
            onChange={(e) => setEditDesc(e.target.value)}
          />
          <div className="flex gap-2 mt-2">
            <button onClick={handleSave} className="bg-green-600 text-white px-3 py-1 rounded text-xs font-medium">Save</button>
            <button onClick={() => setIsEditing(false)} className="bg-gray-200 px-3 py-1 rounded text-xs font-medium">Cancel</button>
          </div>
        </div>
      ) : (
        <div>
          <div className="flex justify-between items-start">
            <h2 className={`font-bold text-lg leading-tight ${task.completed ? 'text-gray-500 line-through' : 'text-gray-800'}`}>
              {task.title}
            </h2>
            <button 
              onClick={() => onToggle(task)}
              className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors focus:outline-none ${task.completed ? 'bg-green-500' : 'bg-gray-300'}`}
            >
              <span className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${task.completed ? 'translate-x-6' : 'translate-x-1'}`} />
            </button>
          </div>
          <p className="text-gray-600 text-sm mt-2 line-clamp-2">
            {task.description || "No description provided."}
          </p>
        </div>
      )}

      <div className="mt-6 pt-4 border-t border-gray-100 flex justify-between items-center">
        <div className="flex gap-3">
          {!isEditing && (
            <button
              onClick={() => setIsEditing(true)}
              className="text-blue-600 hover:text-blue-800 text-xs font-semibold uppercase tracking-wider"
            >
              Edit
            </button>
          )}
          <button
            onClick={() => onDelete(task.id)}
            className="text-red-500 hover:text-red-700 text-xs font-semibold uppercase tracking-wider"
          >
            Delete
          </button>
        </div>
        <span className="text-[10px] text-gray-400 font-mono">
          {new Date(task.created_at).toLocaleDateString()}
        </span>
      </div>
    </div>
  );
}