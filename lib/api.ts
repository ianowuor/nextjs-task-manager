// lib/api.ts

const API_URL =
  process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000";

console.log("API URL:", API_URL);

/*
--------------------------------
Types
--------------------------------
*/

export interface AuthResponse {
  access_token: string;
  token_type: string;
}

export interface Task {
  id: number;
  title: string;
  description?: string;
  completed: boolean;
  owner_id: number;
  created_at: string;
}

export interface TaskCreate {
  title: string;
  description?: string;
  completed?: boolean;
}

/*
--------------------------------
Helper function for requests
--------------------------------
*/

async function handleResponse(res: Response) {
  if (!res.ok) {
    const error = await res.text();
    console.error("API Error:", error);
    throw new Error(error || "Request failed");
  }

  return res.json();
}

/*
--------------------------------
Auth
--------------------------------
*/

export async function registerUser(data: {
  email: string;
  password: string;
}): Promise<any> {
  const res = await fetch(`${API_URL}/auth/register`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(data),
  });

  return handleResponse(res);
}

export async function loginUser(data: {
  email: string;
  password: string;
}): Promise<AuthResponse> {
  const res = await fetch(`${API_URL}/auth/login`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      email: data.email,
      password: data.password,
    }),
  });

  return handleResponse(res);
}

/*
--------------------------------
Tasks
--------------------------------
*/

export async function getTasks(token: string): Promise<Task[]> {
  const res = await fetch(`${API_URL}/tasks/`, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

//   return handleResponse(res);
  if (!res.ok) {
    throw new Error("Failed to fetch tasks");
  }

  return res.json();

}

export async function createTask(
  token: string,
  task: TaskCreate
): Promise<Task> {
  const res = await fetch(`${API_URL}/tasks/`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(task),
  });

  return handleResponse(res);
}

export async function updateTask(
  token: string,
  id: number,
  task: Partial<TaskCreate>
): Promise<Task> {
  const res = await fetch(`${API_URL}/tasks/${id}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(task),
  });

  return handleResponse(res);
}

export async function deleteTask(token: string, id: number): Promise<void> {
  const res = await fetch(`${API_URL}/tasks/${id}`, {
    method: "DELETE",
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  if (!res.ok) {
    const error = await res.text();
    console.error("Delete error:", error);
    throw new Error("Delete failed");
  }
}