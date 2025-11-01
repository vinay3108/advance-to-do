"use client";

import { memo, useCallback } from "react";
import Image from "next/image";
import { useTasks } from "../context/TaskContext";

function TaskItemBase({ task }) {
  const { toggleTask, deleteTask } = useTasks();
  const onToggle = useCallback(() => toggleTask(task.id), [toggleTask, task.id]);
  const onDelete = useCallback(() => deleteTask(task.id), [deleteTask, task.id]);

  return (
    <div
      className="flex items-center justify-between rounded-md bordered surface px-3 py-2 transition-all hover:shadow-sm"
    >
      <label className="flex items-center gap-3">
      <Image
          src="/drag.svg"
          alt="Drag handle"
          width={16}
          height={16}
          className="cursor-grab drag-icon"
        />
        <input type="checkbox" checked={task.completed} onChange={onToggle} className="size-4" />
        <span className={`${task.completed ? "line-through opacity-60" : ""}`}>
          {task.title}
        </span>
      </label>
      <button
        onClick={onDelete}
        className="rounded-md px-2 py-1 text-sm btn-danger hover:opacity-80"
        aria-label="Delete task"
      >
        Delete
      </button>
    </div>
  );
}

export const TaskItem = memo(TaskItemBase);


