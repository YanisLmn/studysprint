export type RevisionTask = {
  id: string;
  title: string;
  subject: string;
  date: string;
  priority: "low" | "medium" | "high";
  completed: boolean;
};

const STORAGE_KEY = "studysprint-planning";

export function getTasks(): RevisionTask[] {
  if (typeof window === "undefined") return [];

  const data = localStorage.getItem(STORAGE_KEY);
  return data ? JSON.parse(data) : [];
}

export function saveTask(
  title: string,
  subject: string,
  date: string,
  priority: RevisionTask["priority"]
) {
  const tasks = getTasks();

  const task: RevisionTask = {
    id: crypto.randomUUID(),
    title,
    subject,
    date,
    priority,
    completed: false,
  };

  localStorage.setItem(
    STORAGE_KEY,
    JSON.stringify([...tasks, task])
  );

  return task;
}

export function toggleTask(id: string) {
  const tasks = getTasks().map((task) =>
    task.id === id
      ? { ...task, completed: !task.completed }
      : task
  );

  localStorage.setItem(
    STORAGE_KEY,
    JSON.stringify(tasks)
  );
}

export function deleteTask(id: string) {
  const tasks = getTasks().filter(
    (task) => task.id !== id
  );

  localStorage.setItem(
    STORAGE_KEY,
    JSON.stringify(tasks)
  );
}