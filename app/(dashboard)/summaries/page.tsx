"use client";

import { useEffect, useState } from "react";
import { FileText, Trash2 } from "lucide-react";
import Link from "next/link";
import {
  getSummaries,
  deleteSummary,
  type Summary,
} from "@/lib/summaries";

export default function SummariesPage() {
  const [summaries, setSummaries] = useState<Summary[]>([]);
  const [selected, setSelected] = useState<Summary | null>(null);

  useEffect(() => {
    setSummaries(getSummaries());
  }, []);

  function handleDelete(id: string) {
    if (!confirm("Supprimer ce résumé ?")) return;
    deleteSummary(id);
    setSummaries(getSummaries());
    setSelected(null);
  }

  return (
    <div className="mx-auto max-w-5xl">
      <h1 className="text-3xl font-bold">Mes résumés</h1>

      <p className="mt-2 text-slate-500">
        Retrouve toutes tes fiches de révision.
      </p>

      {selected ? (
        <div className="mt-8">
          <button
            onClick={() => setSelected(null)}
            className="text-indigo-600"
          >
            ← Retour aux résumés
          </button>

          <div className="mt-5 rounded-3xl bg-white p-8 shadow-sm">
            <h2 className="text-2xl font-bold">
              {selected.courseName}
            </h2>

            <div className="mt-6 whitespace-pre-wrap leading-relaxed text-slate-700">
              {selected.content}
            </div>
          </div>
        </div>
      ) : (
        <div className="mt-8 grid gap-5 md:grid-cols-2">
          {summaries.length === 0 && (
            <div className="rounded-3xl bg-white p-8">
              <p>Aucun résumé enregistré.</p>
              <Link
                href="/courses"
                className="mt-4 inline-block text-indigo-600"
              >
                Générer mon premier résumé →
              </Link>
            </div>
          )}

          {summaries.map((summary) => (
            <div
              key={summary.id}
              className="rounded-3xl bg-white p-6 shadow-sm"
            >
              <div className="flex items-center justify-between">
                <div className="rounded-xl bg-indigo-100 p-3 text-indigo-600">
                  <FileText size={25} />
                </div>

                <button
                  onClick={() => handleDelete(summary.id)}
                  className="text-slate-400 hover:text-red-500"
                  aria-label="Supprimer le résumé"
                >
                  <Trash2 size={20} />
                </button>
              </div>

              <h2 className="mt-5 text-xl font-bold">
                {summary.courseName}
              </h2>

              <p className="mt-2 text-sm text-slate-500">
                {new Date(summary.createdAt).toLocaleDateString("fr-FR")}
              </p>

              <p className="mt-4 line-clamp-3 text-sm text-slate-600">
                {summary.content}
              </p>

              <button
                onClick={() => setSelected(summary)}
                className="mt-5 font-medium text-indigo-600"
              >
                Lire le résumé →
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}