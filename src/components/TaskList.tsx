import React from "react";
import type { TaskList } from "../types";

function TaskList({ taskList, handleComplete }: TaskList) {
  if (taskList.length == 0) {
    return <h4>No tasks found</h4>;
  }
  return (
    <div className="tasklist-table">
      <table>
        <thead>
          <tr>
            <th className="completed"></th>
            <th className="title">Title</th>
            <th className="priority">Priority</th>
            {/*<th className="actions">Actions</th>*/}
          </tr>
        </thead>
        <tbody>
          {taskList.map((task) => (
            <tr key={task.id}>
              <td>
                <input
                  type="checkbox"
                  checked={task.completed}
                  onChange={() => handleComplete(task.id)}
                />
              </td>
              <td>{task.title}</td>
              <td>{task.priority}</td>
              {/*<td>TBD</td>*/}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default React.memo(TaskList);
