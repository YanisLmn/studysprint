"use client";

import { useEffect, useState } from "react";
import { CalendarDays, Plus, Trash2 } from "lucide-react";
import {
  getTasks,
  saveTask,
  toggleTask,
  deleteTask,
  type RevisionTask,
} from "@/lib/planning";

export default function PlanningPage() {
  const [tasks, setTasks] = useState<RevisionTask[]>([]);
  const [title, setTitle] = useState("");
  const [subject, setSubject] = useState("");
  const [date, setDate] = useState("");
  const [priority, setPriority] =
    useState<RevisionTask["priority"]>("medium");

  useEffect(() => {
    setTasks(getTasks());
  }, []);

  function handleAdd() {
    if (!title.trim() || !subject.trim() || !date) return;

    saveTask(title.trim(), subject.trim(), date, priority);
    setTasks(getTasks());

    setTitle("");
    setSubject("");
    setDate("");
    setPriority("medium");
  }

  function handleToggle(id: string) {
    toggleTask(id);
    setTasks(getTasks());
  }

  function handleDelete(id: string) {
    deleteTask(id);
    setTasks(getTasks());
  }

  const completed = tasks.filter((task) => task.completed).length;

  const progress = tasks.length
    ? Math.round((completed / tasks.length) * 100)
    : 0;

  const sortedTasks = [...tasks].sort(
    (a, b) => a.date.localeCompare(b.date)
  );

  const priorities = {
    low: {
      label: "Faible",
      color: "bg-green-100 text-green-700",
    },
    medium: {
      label: "Moyenne",
      color: "bg-orange-100 text-orange-700",
    },
    high: {
      label: "Haute",
      color: "bg-red-100 text-red-700",
    },
  };

  return (
    <div className="mx-auto max-w-5xl">
      <h1 className="text-3xl font-bold">
        Mon planning
      </h1>

      <p className="mt-2 text-slate-500">
        Organise tes révisions et atteins tes objectifs.
      </p>

      <div className="mt-8 rounded-3xl bg-indigo-600 p-6 text-white">
        <p className="text-indigo-100">
          Progression de mes révisions
        </p>

        <p className="mt-3 text-4xl font-bold">
          {progress}%
        </p>

        <div className="mt-5 h-3 rounded-full bg-indigo-400">
          <div
            className="h-3 rounded-full bg-white transition-all"
            style={{ width: `${progress}%` }}
          />
        </div>

        <p className="mt-4 text-sm">
          {completed} tâche(s) terminée(s) sur {tasks.length}
        </p>
      </div>

      <div className="mt-8 rounded-3xl bg-white p-6 shadow-sm">
        <h2 className="text-xl font-bold">
          Ajouter une révision
        </h2>

        <div className="mt-5 grid gap-4 md:grid-cols-2">
          <input
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Ex : Réviser les muscles"
            className="rounded-xl border p-3"
          />

          <input
            value={subject}
            onChange={(e) => setSubject(e.target.value)}
            placeholder="Matière"
            className="rounded-xl border p-3"
          />

          <input
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            className="rounded-xl border p-3"
          />

          <select
            value={priority}
            onChange={(e) =>
              setPriority(
                e.target.value as RevisionTask["priority"]
              )
            }
            className="rounded-xl border p-3"
          >
            <option value="low">Priorité faible</option>
            <option value="medium">Priorité moyenne</option>
            <option value="high">Priorité haute</option>
          </select>
        </div>

        <button
          onClick={handleAdd}
          disabled={!title.trim() || !subject.trim() || !date}
          className="mt-5 flex items-center gap-2 rounded-xl bg-indigo-600 px-5 py-3 font-medium text-white disabled:opacity-40"
        >
          <Plus size={20} />
          Ajouter au planning
        </button>
      </div>

      <h2 className="mt-8 text-xl font-bold">
        Mes révisions
      </h2>

      <div className="mt-5 space-y-4">
        {tasks.length === 0 && (
          <div className="rounded-3xl bg-white p-8 text-center text-slate-500">
            Aucune révision prévue.
          </div>
        )}

        {sortedTasks.map((task) => (
          <div
            key={task.id}
            className="flex items-center gap-4 rounded-2xl bg-white p-5 shadow-sm"
          >
            <input
              type="checkbox"
              checked={task.completed}
              onChange={() => handleToggle(task.id)}
              aria-label="Marquer la tâche comme terminée"
              className="h-5 w-5 accent-indigo-600"
            />

            <div className="min-w-0 flex-1">
              <h3
                className={`font-bold ${
                  task.completed
                    ? "line-through text-slate-400"
                    : ""
                }`}
              >
                {task.title}
              </h3>

              <p className="mt-1 text-sm text-slate-500">
                {task.subject}
              </p>

              <div className="mt-3 flex flex-wrap items-center gap-3">
                <span className="flex items-center gap-1 text-sm text-slate-500">
                  <CalendarDays size={16} />
                  {new Date(
                    task.date + "T00:00:00"
                  ).toLocaleDateString("fr-FR")}
                </span>

                <span
                  className={`rounded-full px-3 py-1 text-xs font-medium ${
                    priorities[task.priority].color
                  }`}
                >
                  {priorities[task.priority].label}
                </span>
              </div>
            </div>

            <button
              onClick={() => handleDelete(task.id)}
              aria-label="Supprimer la tâche"
              className="text-slate-400 hover:text-red-500"
            >
              <Trash2 size={20} />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}