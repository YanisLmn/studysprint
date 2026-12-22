export type Summary = {
  id: string;
  courseName: string;
  content: string;
  createdAt: string;
};

const STORAGE_KEY = "studysprint-summaries";

export function getSummaries(): Summary[] {
  if (typeof window === "undefined") return [];

  const data = localStorage.getItem(STORAGE_KEY);

  return data ? JSON.parse(data) : [];
}

export function saveSummary(
  courseName: string,
  content: string
) {
  const summaries = getSummaries();

  const summary: Summary = {
    id: crypto.randomUUID(),
    courseName,
    content,
    createdAt: new Date().toISOString(),
  };

  localStorage.setItem(
    STORAGE_KEY,
    JSON.stringify([summary, ...summaries])
  );

  return summary;
}

export function deleteSummary(id: string) {
  const summaries = getSummaries();

  localStorage.setItem(
    STORAGE_KEY,
    JSON.stringify(
      summaries.filter((summary) => summary.id !== id)
    )
  );
}