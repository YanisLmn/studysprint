export type QuizQuestion = {
  question: string;
  options: string[];
  correctAnswer: number;
};

export type Quiz = {
  id: string;
  courseName: string;
  questions: QuizQuestion[];
};

const STORAGE_KEY = "studysprint-quizzes";

export function getQuizzes(): Quiz[] {
  if (typeof window === "undefined") return [];

  const data = localStorage.getItem(STORAGE_KEY);
  return data ? JSON.parse(data) : [];
}

export function saveQuiz(
  courseName: string,
  questions: QuizQuestion[]
) {
  const quizzes = getQuizzes();

  const quiz: Quiz = {
    id: crypto.randomUUID(),
    courseName,
    questions,
  };

  localStorage.setItem(
    STORAGE_KEY,
    JSON.stringify([quiz, ...quizzes])
  );

  return quiz;
}

export function deleteQuiz(id: string) {
  const quizzes = getQuizzes();

  localStorage.setItem(
    STORAGE_KEY,
    JSON.stringify(
      quizzes.filter((quiz) => quiz.id !== id)
    )
  );
}