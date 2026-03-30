export interface Task {
  id: number;
  title: string;
  description?: string;
  completed: boolean;
  owner_id: number;
}