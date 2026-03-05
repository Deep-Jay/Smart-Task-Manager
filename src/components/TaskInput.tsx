import { useState, type SyntheticEvent } from "react";
import type { Task, TaskInputProps } from "../types";
import React from "react";

const generateRandomId = () => {
  return "id-" + Math.random().toString(36).slice(2, 9) + Date.now();
};

function TaskInput({ taskList, handleAddTask }: TaskInputProps) {
  const [title, setTitle] = useState("");
  const [prio, setPrio] = useState<Task["priority"]>("low");
  const handleFormSubmit = (e: SyntheticEvent) => {
    e.preventDefault();
    const newTask: Task = {
      id: generateRandomId(),
      title: title,
      completed: false,
      priority: prio as Task["priority"],
    };
    handleAddTask([newTask, ...taskList]);
    setTitle("");
    setPrio("low");
  };

  return (
    <form onSubmit={handleFormSubmit} className="task-input">
      <fieldset role="group">
        <input
          name="title"
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Enter Title"
        />
        <select
          name="prio"
          value={prio}
          onChange={(e) => setPrio(e.target.value as Task["priority"])}
        >
          <option value="low">Low</option>
          <option value="medium">Medium</option>
          <option value="high">High</option>
        </select>
        <button type="submit" disabled={title === ""}>
          Add
        </button>
      </fieldset>
    </form>
  );
}

export default React.memo(TaskInput);
