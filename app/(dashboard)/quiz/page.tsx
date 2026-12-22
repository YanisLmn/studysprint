"use client";
import { saveResult } from "@/lib/results";
import { useEffect, useState } from "react";
import { getQuizzes, type Quiz } from "@/lib/quiz";
import Link from "next/link";

export default function QuizPage() {
  const [quizzes, setQuizzes] = useState<Quiz[]>([]);
  const [selected, setSelected] = useState<Quiz | null>(null);
  const [index, setIndex] = useState(0);
  const [answer, setAnswer] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);

  useEffect(() => {
    setQuizzes(getQuizzes());
  }, []);

  function startQuiz(quiz: Quiz) {
    setSelected(quiz);
    setIndex(0);
    setAnswer(null);
    setScore(0);
    setFinished(false);
  }

  const question = selected?.questions[index];

  function selectAnswer(choice: number) {
    if (answer !== null || !question) return;

    setAnswer(choice);

    if (choice === question.correctAnswer) {
      setScore(score + 1);
    }
  }

 function nextQuestion() {
  if (!selected || answer === null || finished) return;

  if (index === selected.questions.length - 1) {
    saveResult(
      selected.courseName,
      score,
      selected.questions.length
    );

    setFinished(true);
  } else {
    setIndex(index + 1);
    setAnswer(null);
  }
}

  return (
    <div className="max-w-4xl mx-auto">
      <h1 className="text-3xl font-bold">Mes QCM</h1>

      <p className="mt-2 text-slate-500">
        Teste tes connaissances et mesure tes progrès.
      </p>

      {!selected ? (
        <div className="mt-8 grid gap-5 md:grid-cols-2">
          {quizzes.length === 0 && (
            <div className="rounded-3xl bg-white p-8">
              <p>Aucun QCM enregistré.</p>
              <Link
                href="/courses"
                className="mt-4 inline-block text-indigo-600"
              >
                Générer un QCM depuis mes cours
              </Link>
            </div>
          )}

          {quizzes.map((quiz) => (
            <button
              key={quiz.id}
              onClick={() => startQuiz(quiz)}
              className="rounded-3xl bg-white p-6 text-left shadow-sm hover:shadow-md"
            >
              <h2 className="text-xl font-bold">
                📝 {quiz.courseName}
              </h2>

              <p className="mt-2 text-slate-500">
                {quiz.questions.length} questions
              </p>

              <p className="mt-4 font-medium text-indigo-600">
                Commencer le QCM →
              </p>
            </button>
          ))}
        </div>
      ) : (
        <div className="mt-8">
          <button
            onClick={() => setSelected(null)}
            className="text-indigo-600"
          >
            ← Retour aux QCM
          </button>

          {finished ? (
            <div className="mt-6 rounded-3xl bg-white p-10 text-center shadow-sm">
              <div className="text-6xl">🏆</div>

              <h2 className="mt-5 text-3xl font-bold">
                QCM terminé !
              </h2>

              <p className="mt-6 text-5xl font-bold text-indigo-600">
                {(score / selected.questions.length * 10).toFixed(1)}/10
              </p>

              <p className="mt-4 text-slate-500">
                {score} bonnes réponses sur{" "}
                {selected.questions.length}
              </p>

              <button
                onClick={() => startQuiz(selected)}
                className="mt-8 rounded-xl bg-indigo-600 px-6 py-3 text-white"
              >
                Recommencer
              </button>
            </div>
          ) : question ? (
            <div className="mt-6 rounded-3xl bg-white p-8 shadow-sm">
              <div className="flex justify-between">
                <p className="font-medium text-indigo-600">
                  Question {index + 1} / {selected.questions.length}
                </p>

                <p className="text-slate-500">
                  Score : {score}
                </p>
              </div>

              <div className="mt-4 h-2 rounded-full bg-slate-200">
                <div
                  className="h-2 rounded-full bg-indigo-600 transition-all"
                  style={{
                    width: `${((index + 1) / selected.questions.length) * 100}%`,
                  }}
                />
              </div>

              <h2 className="mt-8 text-xl font-bold">
                {question.question}
              </h2>

              <div className="mt-6 grid gap-3">
                {question.options.map((option, i) => {
                  let color = "border-slate-200 hover:bg-slate-50";

                  if (answer !== null) {
                    if (i === question.correctAnswer) {
                      color = "border-green-500 bg-green-100 text-green-800";
                    } else if (i === answer) {
                      color = "border-red-500 bg-red-100 text-red-800";
                    }
                  }

                  return (
                    <button
                      key={i}
                      disabled={answer !== null}
                      onClick={() => selectAnswer(i)}
                      className={`rounded-xl border-2 p-4 text-left font-medium ${color}`}
                    >
                      {["A", "B", "C", "D"][i]}. {option}
                    </button>
                  );
                })}
              </div>

              {answer !== null && (
                <div className="mt-5">
                  {answer === question.correctAnswer ? (
                    <p className="font-bold text-green-600">
                      ✓ Bonne réponse !
                    </p>
                  ) : (
                    <p className="font-bold text-red-600">
                      ✗ Bonne réponse :{" "}
                      {question.options[question.correctAnswer]}
                    </p>
                  )}
                </div>
              )}

              <button
                disabled={answer === null}
                onClick={nextQuestion}
                className="mt-8 w-full rounded-xl bg-indigo-600 py-4 font-medium text-white disabled:opacity-40"
              >
                {index === selected.questions.length - 1
                  ? "Voir mon résultat"
                  : "Question suivante →"}
              </button>
            </div>
          ) : null}
        </div>
      )}
    </div>
  );
}