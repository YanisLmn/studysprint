export type QuizResult = {
  id: string;
  courseName: string;
  score: number;
  total: number;
  date: string;
};

const STORAGE_KEY = "studysprint-results";

export function getResults(): QuizResult[] {
  if (typeof window === "undefined") return [];

  const data = localStorage.getItem(STORAGE_KEY);
  return data ? JSON.parse(data) : [];
}

export function saveResult(
  courseName: string,
  score: number,
  total: number
) {
  const results = getResults();

  const result: QuizResult = {
    id: crypto.randomUUID(),
    courseName,
    score,
    total,
    date: new Date().toISOString(),
  };

  localStorage.setItem(
    STORAGE_KEY,
    JSON.stringify([result, ...results])
  );

  return result;
}