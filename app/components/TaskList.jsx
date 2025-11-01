"use client";

import { DragDropContext, Draggable, Droppable } from "@hello-pangea/dnd";
import { useCallback, useMemo } from "react";
import { useTasks } from "../context/TaskContext";
import { TaskItem } from "./TaskItem";

export function TaskList() {
  const { tasks, filter, reorderTasks } = useTasks();

  const visible = useMemo(() => {
    if (filter === "active") return tasks.filter((t) => !t.completed);
    if (filter === "completed") return tasks.filter((t) => t.completed);
    return tasks;
  }, [tasks, filter]);

  const onDragEnd = useCallback((result) => {
    if (!result.destination) return;
    if (result.source.index === result.destination.index) return;
    reorderTasks(result.source.index, result.destination.index);
  }, [reorderTasks]);

  return (
    <DragDropContext onDragEnd={onDragEnd}>
      <Droppable droppableId="task-list">
        {(provided) => (
          <div ref={provided.innerRef} {...provided.droppableProps} className="flex flex-col gap-2">
            {visible.map((task, index) => (
              <Draggable key={task.id} draggableId={task.id} index={index}>
                {(drag) => (
                  <div ref={drag.innerRef} {...drag.draggableProps} {...drag.dragHandleProps}>
                    <TaskItem task={task} index={index} />
                  </div>
                )}
              </Draggable>
            ))}
            {provided.placeholder}
          </div>
        )}
      </Droppable>
    </DragDropContext>
  );
}

export default TaskList;

