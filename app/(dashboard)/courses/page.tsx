"use client";
import { saveSummary } from "@/lib/summaries";
import { saveQuiz } from "@/lib/quiz";
import { saveFlashcards } from "@/lib/flashcards";
import { useEffect, useState } from "react";
import Link from "next/link";
import {
  BookOpen,
  Plus,
  Trash2,
  FileText,
} from "lucide-react";
import {
  getCourses,
  deleteCourse,
  type Course,
} from "@/lib/courses";

export default function CoursesPage() {
  const [courses, setCourses] = useState<Course[]>([]);
  const [selected, setSelected] = useState<string | null>(null);
const [generating, setGenerating] = useState(false);
const [result, setResult] = useState("");
const [generationError, setGenerationError] = useState("");
  useEffect(() => {
    setCourses(getCourses());
  }, []);

  function handleDelete(id: string) {
    if (!window.confirm("Supprimer définitivement ce cours ?")) {
      return;
    }

    deleteCourse(id);
    setCourses(getCourses());
  }
async function generate(
  course: Course,
  type: "summary" | "flashcards" | "quiz"
) {
  setGenerating(true);
  setResult("");
  setGenerationError("");

  try {
    const response = await fetch("/api/generate", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        text: course.text,
        type,
      }),
    });

    const data = await response.json();

console.log("Réponse API :", data);

if (type === "flashcards" && !Array.isArray(data.cards)) {
  throw new Error("L'API ne renvoie pas les cartes.");
}

    if (!response.ok) {
      throw new Error(data.error);
    }

    if (type === "flashcards" && Array.isArray(data.cards)) {
  saveFlashcards(course.name, data.cards);
}

if (type === "quiz") {
  if (!Array.isArray(data.questions)) {
    throw new Error("L'API ne renvoie pas les questions.");
  }

  saveQuiz(course.name, data.questions);
}

if (type === "summary") {
  saveSummary(course.name, data.message);
}

setResult(data.message);
 } catch (err) {
  console.error(err);
  setGenerationError(
    err instanceof Error
      ? err.message
      : "Erreur inconnue."
  );
} finally {
  setGenerating(false);
}
}
  return (
    <div className="max-w-6xl mx-auto">
      <div className="flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold sm:text-3xl">
            Mes cours
          </h1>

          <p className="mt-2 text-slate-500">
            Retrouve tous tes supports de révision.
          </p>
        </div>

        <Link
          href="/upload"
          className="flex items-center gap-2 rounded-xl bg-indigo-600 px-5 py-3 text-white hover:bg-indigo-700 transition"
        >
          <Plus size={20} />
          Importer
        </Link>
      </div>

      <p className="mt-8 text-slate-500">
        {courses.length} cours enregistré(s)
      </p>
{generating && <p>Génération en cours...</p>}

{result && (
  <div className="mt-4 rounded-xl bg-white p-4 whitespace-pre-wrap">
  {result}
</div>
)}

{generationError && (
  <p className="mt-4 text-red-600">
    {generationError}
  </p>
)}
      {courses.length === 0 ? (
        <div className="mt-6 rounded-3xl bg-white p-12 text-center">
          <BookOpen
            size={48}
            className="mx-auto text-indigo-600"
          />

          <h2 className="mt-4 text-xl font-bold">
            Aucun cours pour le moment
          </h2>

          <p className="mt-2 text-slate-500">
            Importe ton premier PDF pour commencer.
          </p>

          <Link
            href="/upload"
            className="mt-5 inline-block rounded-xl bg-indigo-600 px-5 py-3 text-white"
          >
            Importer un cours
          </Link>
        </div>
      ) : (
        <div className="mt-6 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {courses.map((course) => (
            <div
              key={course.id}
              className="rounded-3xl bg-white p-6 shadow-sm"
            >
              <div className="flex items-center justify-between">
                <div className="rounded-xl bg-indigo-100 p-3">
                  <BookOpen
                    size={28}
                    className="text-indigo-600"
                  />
                </div>

                <button
                  aria-label="Supprimer le cours"
                  onClick={() => handleDelete(course.id)}
                  className="text-slate-400 hover:text-red-500"
                >
                  <Trash2 size={20} />
                </button>
              </div>

              <h2 className="mt-5 text-xl font-bold break-words">
                {course.name}
              </h2>

              <p className="mt-2 text-sm text-slate-500">
                {course.pages} pages · {course.words} mots
              </p>

              <p className="mt-2 text-xs text-slate-400">
                Ajouté le{" "}
                {new Date(course.createdAt).toLocaleDateString("fr-FR")}
              </p>

              <button
                onClick={() =>
                  setSelected(
                    selected === course.id ? null : course.id
                  )
                }
                className="mt-5 flex w-full items-center justify-center gap-2 rounded-xl bg-indigo-50 py-3 font-medium text-indigo-600 hover:bg-indigo-100"
              >
                <FileText size={18} />
                {selected === course.id
                  ? "Fermer le cours"
                  : "Ouvrir le cours"}
              </button>
<div className="mt-4 grid gap-2">
  <button
    disabled={generating}
    onClick={() => generate(course, "summary")}
    className="rounded-xl bg-indigo-600 p-3 text-white disabled:opacity-50"
  >
    ✨ Générer un résumé
  </button>

  <button
    disabled={generating}
    onClick={() => generate(course, "flashcards")}
    className="rounded-xl bg-purple-600 p-3 text-white disabled:opacity-50"
  >
    🧠 Générer des flashcards
  </button>

  <button
    disabled={generating}
    onClick={() => generate(course, "quiz")}
    className="rounded-xl bg-emerald-600 p-3 text-white disabled:opacity-50"
  >
    📝 Générer un quiz
  </button>
</div>
              {selected === course.id && (
                <div className="mt-4 max-h-80 overflow-y-auto whitespace-pre-wrap rounded-xl bg-slate-50 p-4 text-sm">
                  {course.text}
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}