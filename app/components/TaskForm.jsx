"use client";

import { memo, useCallback, useMemo, useState } from "react";
import { useTasks } from "../context/TaskContext";

function TaskFormBase() {
  const { addTask } = useTasks();
  const [title, setTitle] = useState("");
  const [error, setError] = useState(null);

  const disabled = useMemo(() => title.trim().length === 0, [title]);

  const onSubmit = useCallback(
    (e) => {
      e.preventDefault();
      const trimmed = title.trim();
      if (!trimmed) {
        setError("Task cannot be empty");
        return;
      }
      addTask(trimmed);
      setTitle("");
      setError(null);
    },
    [title, addTask]
  );

  return (
    <form onSubmit={onSubmit} className="flex w-full gap-2">
      <input
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        placeholder="Add a task..."
        className="flex-1 rounded-md bordered surface px-3 py-2 outline-none"
      />
      <button
        type="submit"
        disabled={disabled}
        className="btn rounded-md px-4 py-2 transition-opacity disabled:opacity-40"
      >
        Add
      </button>
      {error && <span className="sr-only" aria-live="polite">{error}</span>}
    </form>
  );
}

export const TaskForm = memo(TaskFormBase);


