"use client";

import { useCallback } from "react";
import { useTasks } from "../context/TaskContext";

export function FilterBar() {
  const { filter, setFilter, clearCompleted, tasks } = useTasks();

  const set = useCallback((f) => () => setFilter(f), [setFilter]);
  const completedCount = tasks.filter((t) => t.completed).length;

  return (
    <div className="flex flex-wrap items-center justify-between gap-3 rounded-md bordered surface p-2">
      <div className="flex gap-2">
        <button onClick={set("all")} className={`rounded-md px-3 py-1 text-sm ${filter === "all" ? "bordered" : ""}`}>All</button>
        <button onClick={set("active")} className={`rounded-md px-3 py-1 text-sm ${filter === "active" ? "bordered" : ""}`}>Active</button>
        <button onClick={set("completed")} className={`rounded-md px-3 py-1 text-sm ${filter === "completed" ? "bordered" : ""}`}>Completed</button>
      </div>
      <button
        onClick={clearCompleted}
        disabled={completedCount === 0}
        className="rounded-md px-3 py-1 text-sm disabled:opacity-40"
      >
        Clear completed ({completedCount})
      </button>
    </div>
  );
}


