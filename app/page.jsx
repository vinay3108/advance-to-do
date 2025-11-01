"use client";

import dynamic from "next/dynamic";
import { TaskProvider } from "./context/TaskContext";
import { TaskForm } from "./components/TaskForm";
import { FilterBar } from "./components/FilterBar";
import { ThemeToggle } from "./components/ThemeToggle";
const TaskList = dynamic(() => import("./components/TaskList"), { ssr: false });

export default function Home() {
  return (
    <div className="flex min-h-screen items-start justify-center bg-background text-foreground p-6 font-sans">
      <TaskProvider>
        <main className="w-full max-w-2xl space-y-4">
          <header className="flex items-center justify-between">
            <h1 className="text-2xl font-semibold">Advanced Task Manager</h1>
            <ThemeToggle />
          </header>
          <TaskForm />
          <FilterBar />
          <section className="rounded-md bg-transparent">
            <TaskList />
          </section>
        </main>
      </TaskProvider>
    </div>
  );
}


