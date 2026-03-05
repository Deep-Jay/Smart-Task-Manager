export type Task = {
  id: string;
  title: string;
  completed: boolean;
  priority: "low" | "medium" | "high";
};

export interface TaskList {
  taskList: Task[];
  handleComplete: (id: Task["id"]) => void;
}

export interface TaskInputProps {
  taskList: Task[];
  handleAddTask: (tasks: Task[]) => void;
}

export interface FilterPanelProps {
  status: Status;
  setStatus: (staus: Status) => void;
  priority: Priority;
  setPriority: (prio: Priority) => void;
  searchTerm: string;
  setSearchTerm: (term: string) => void;
}

export type Status = "all" | "completed" | "active";
export type Priority = "all" | "low" | "medium" | "high";

export interface StatsPanelProps {
  taskLisk: Task[];
}
