import React from "react";
import type { FilterPanelProps, Priority, Status } from "../types";

function FilterPanel({
  status,
  setStatus,
  priority,
  setPriority,
  searchTerm,
  setSearchTerm,
}: FilterPanelProps) {
  return (
    <div className="filter-panel">
      <div role="group">
        <label>
          <small>Filter by status</small>
          <select
            value={status}
            onChange={(e) => setStatus(e.target.value as Status)}
          >
            <option value="all">All</option>
            <option value="completed">Completed</option>
            <option value="active">Active</option>
          </select>
        </label>
        <label>
          <small>Filter by Priority</small>
          <select
            value={priority}
            onChange={(e) => setPriority(e.target.value as Priority)}
          >
            <option value="all">All</option>
            <option value="low">Low</option>
            <option value="medium">Medium</option>
            <option value="high">High</option>
          </select>
        </label>
        <label>
          <small>Search by Term</small>
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search by Term"
          />
        </label>
      </div>
    </div>
  );
}

export default React.memo(FilterPanel);
