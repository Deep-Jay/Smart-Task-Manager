import React from "react";
import type { StatsPanelProps } from "../types";

function StatsPanel({ taskLisk }: StatsPanelProps) {
  return (
    <div className="stats-panel">
      <div className="panel total-count">
        <small>Total tasks</small>
        <h3>{taskLisk.length}</h3>
      </div>
      <div className="panel completed-count">
        <small>Completed count</small>
        <h3>
          {
            taskLisk.filter((task) => {
              return task.completed;
            }).length
          }
        </h3>
      </div>
      <div className="panel active-count">
        <small>Active count</small>
        <h3>
          {
            taskLisk.filter((task) => {
              return !task.completed;
            }).length
          }
        </h3>
      </div>
      <div className="panel high-count">
        <small>High priority count</small>
        <h3>
          {
            taskLisk.filter((task) => {
              return task.priority === "high";
            }).length
          }
        </h3>
      </div>
      <div className="panel percent-complete">
        <small>Completion percentage</small>
        <h3>
          <progress
            value={
              taskLisk.filter((task) => {
                return task.completed;
              }).length
            }
            max={taskLisk.length}
          />
        </h3>
      </div>
    </div>
  );
}

export default React.memo(StatsPanel);
