"use client";
import { getSettings } from "@/lib/settings";
import { useEffect, useState } from "react";
import Link from "next/link";
import {
  BookOpen,
  Brain,
  ClipboardCheck,
  Target,
  Trophy,
  Upload,
} from "lucide-react";

import { getCourses } from "@/lib/courses";
import { getFlashcardDecks } from "@/lib/flashcards";
import { getQuizzes } from "@/lib/quiz";
import { getResults, type QuizResult } from "@/lib/results";

export default function Dashboard() {
  const [firstName, setFirstName] = useState("");
const [dailyGoal, setDailyGoal] = useState(30);
  const [courseCount, setCourseCount] = useState(0);
  const [cardCount, setCardCount] = useState(0);
  const [quizCount, setQuizCount] = useState(0);
  const [results, setResults] = useState<QuizResult[]>([]);

  useEffect(() => {
    const settings = getSettings();
setFirstName(settings.firstName);
setDailyGoal(settings.dailyGoal);
    setCourseCount(getCourses().length);

    setCardCount(
      getFlashcardDecks().reduce(
        (total, deck) => total + deck.cards.length,
        0
      )
    );

    setQuizCount(getQuizzes().length);
    setResults(getResults());
  }, []);

  const correct = results.reduce(
    (total, result) => total + result.score,
    0
  );

  const total = results.reduce(
    (sum, result) => sum + result.total,
    0
  );

  const successRate = total
    ? Math.round((correct / total) * 100)
    : 0;

  const stats = [
    {
      label: "Cours importés",
      value: courseCount,
      icon: BookOpen,
      color: "bg-indigo-100 text-indigo-600",
    },
    {
      label: "Flashcards créées",
      value: cardCount,
      icon: Brain,
      color: "bg-purple-100 text-purple-600",
    },
    {
      label: "QCM terminés",
      value: results.length,
      icon: ClipboardCheck,
      color: "bg-green-100 text-green-600",
    },
    {
      label: "Taux de réussite",
      value: total ? `${successRate}%` : "—",
      icon: Target,
      color: "bg-orange-100 text-orange-600",
    },
  ];

  return (
    <div className="mx-auto max-w-7xl">
      <h1 className="text-2xl font-bold sm:text-4xl">
        Bonjour {firstName || "à toi"} 👋
      </h1>

      <p className="mt-2 text-slate-500">
        Ton objectif du jour : {dailyGoal} minutes de révision.
      </p>

      <div className="mt-6 grid grid-cols-2 gap-3 sm:gap-5 xl:grid-cols-4">
        {stats.map((stat) => (
          <div
            key={stat.label}
            className="rounded-2xl bg-white p-4 shadow-sm sm:rounded-3xl sm:p-6"
          >
            <div className={`inline-flex rounded-xl p-3 ${stat.color}`}>
              <stat.icon size={25} />
            </div>

            <p className="mt-5 text-3xl font-bold">
              {stat.value}
            </p>

            <p className="mt-2 text-sm text-slate-500">
              {stat.label}
            </p>
          </div>
        ))}
      </div>

      <div className="mt-8 rounded-3xl bg-indigo-600 p-8 text-white">
        <h2 className="text-2xl font-bold">
          Prêt pour une nouvelle révision ?
        </h2>

        <p className="mt-2 text-indigo-100">
          Transforme tes cours en supports de révision.
        </p>

        <Link
          href="/upload"
          className="mt-6 inline-flex items-center gap-2 rounded-xl bg-white px-5 py-3 font-medium text-indigo-600"
        >
          <Upload size={20} />
          Importer un cours
        </Link>
      </div>

      <div className="mt-8 grid gap-6 lg:grid-cols-2">
        <div className="rounded-3xl bg-white p-6 shadow-sm">
          <h2 className="text-xl font-bold">
            Mes performances
          </h2>

          <p className="mt-6 text-4xl font-bold text-indigo-600">
            {total ? `${successRate}%` : "—"}
          </p>

          <p className="mt-2 text-slate-500">
            Taux de réussite global
          </p>

          <div className="mt-5 h-3 rounded-full bg-slate-100">
            <div
              className="h-3 rounded-full bg-indigo-600 transition-all"
              style={{ width: `${successRate}%` }}
            />
          </div>

          <p className="mt-5 text-sm text-slate-500">
            {correct} bonnes réponses sur {total}
          </p>

          <p className="mt-2 text-sm text-slate-500">
            {quizCount} QCM disponibles
          </p>
        </div>

        <div className="rounded-3xl bg-white p-6 shadow-sm">
          <h2 className="text-xl font-bold">
            Derniers résultats
          </h2>

          {results.length === 0 && (
            <p className="mt-5 text-slate-500">
              Termine ton premier QCM pour voir tes résultats.
            </p>
          )}

          <div className="mt-5 space-y-3">
            {results.slice(0, 5).map((result) => (
              <div
                key={result.id}
                className="flex items-center justify-between gap-3 rounded-xl bg-slate-50 p-4"
              >
                <div className="flex items-center gap-3">
                  <Trophy
                    size={22}
                    className="shrink-0 text-amber-500"
                  />

                  <div>
                    <p className="font-medium">
                      {result.courseName}
                    </p>

                    <p className="text-xs text-slate-500">
                      {new Date(result.date).toLocaleDateString("fr-FR")}
                    </p>
                  </div>
                </div>

                <p className="font-bold text-indigo-600">
                  {(result.score / result.total * 10).toFixed(1)}/10
                </p>
              </div>
            ))}
          </div>

          <Link
            href="/quiz"
            className="mt-5 inline-block font-medium text-indigo-600"
          >
            Accéder à mes QCM →
          </Link>
        </div>
      </div>
    </div>
  );
}