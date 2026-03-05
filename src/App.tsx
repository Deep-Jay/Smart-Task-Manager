import { useCallback, useMemo, useState } from "react";
import "./App.css";
import TaskInput from "./components/TaskInput";
import TaskList from "./components/TaskList";
import { tasks } from "./taskdata";
import type { Priority, Status, Task } from "./types";
import FilterPanel from "./components/FilterPanel";
import StatsPanel from "./components/StatsPanel";

function App() {
  const [taskList, setTaskList] = useState(tasks);
  const [status, setStatus] = useState<Status>("all");
  const [priority, setPriority] = useState<Priority>("all");
  const [searchTerm, setSearchTerm] = useState("");

  const handleStatusChange = useCallback((status: Status) => {
    setStatus(status);
  }, []);

  const handlePriorityChange = useCallback((priority: Priority) => {
    setPriority(priority);
  }, []);

  const handleSearchTermChange = useCallback((term: string) => {
    setSearchTerm(term);
  }, []);

  const filteredTasks: Task[] = useMemo(() => {
    return taskList.filter((task) => {
      const searchMacth = task.title
        .toLowerCase()
        .includes(searchTerm.toLowerCase());
      let priorityMatch = true;
      if (!(priority === "all")) {
        priorityMatch = (priority as Task["priority"]) === task.priority;
      }
      let statusMatch = true;
      if (!(status === "all")) {
        if (status === "completed") {
          statusMatch = task.completed;
        } else if (status === "active") {
          statusMatch = !task.completed;
        }
      }
      return searchMacth && priorityMatch && statusMatch;
    });
  }, [taskList, status, priority, searchTerm]);

  const onToggleComplete = useCallback(
    (id: Task["id"]) => {
      setTaskList(
        taskList.map((task) => {
          if (id === task.id) {
            return { ...task, completed: !task.completed };
          }
          return { ...task };
        }),
      );
      console.log(taskList);
    },
    [taskList],
  );

  return (
    <div className="container">
      <h1>Smart Task Manger</h1>
      <TaskInput taskList={taskList} handleAddTask={setTaskList} />
      <FilterPanel
        status={status}
        setStatus={handleStatusChange}
        priority={priority}
        setPriority={handlePriorityChange}
        searchTerm={searchTerm}
        setSearchTerm={handleSearchTermChange}
      />
      <TaskList taskList={filteredTasks} handleComplete={onToggleComplete} />
      <StatsPanel taskLisk={taskList} />
    </div>
  );
}

export default App;
