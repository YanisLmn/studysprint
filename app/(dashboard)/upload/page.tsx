"use client";

import { useState } from "react";
import {
  UploadCloud,
  FileText,
  X,
  Sparkles,
  Loader2,
} from "lucide-react";
import { extractPdfText } from "@/lib/pdf";
import { saveCourse } from "@/lib/courses";
import { useRouter } from "next/navigation";
export default function UploadPage() {
    const router = useRouter();
  const [file, setFile] = useState<File | null>(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [text, setText] = useState("");
  const [pages, setPages] = useState(0);

  function selectFile(selected?: File) {
    if (!selected || loading) return;

    if (selected.type !== "application/pdf") {
      setError("Sélectionne un fichier PDF.");
      return;
    }

    setError("");
    setText("");
    setPages(0);
    setFile(selected);
  }

  async function analyzePdf() {
    if (!file || loading) return;

    setLoading(true);
    setError("");
    setText("");
    setPages(0);

    try {
      const result = await extractPdfText(file);

      setText(result.text);
      setPages(result.pages);

      if (!result.text.trim()) {
        setError("Aucun texte détecté dans ce PDF.");
      }
    } catch (err) {
      console.error(err);
      setError("Impossible de lire ce PDF.");
    } finally {
      setLoading(false);
    }
  }
function handleSaveCourse() {
    if (!file || !text.trim() || loading) return;

    try {
      saveCourse(file.name, text, pages);
      router.push("/courses");
    } catch (err) {
      console.error(err);
      setError("Impossible d'enregistrer le cours.");
    }
  }
  return (
    <div className="max-w-4xl mx-auto">
      <h1 className="text-3xl font-bold">
        Importer un PDF
      </h1>

      <p className="mt-2 text-slate-500">
        Transforme tes cours en supports de révision.
      </p>

      <label
        onDragOver={(e) => e.preventDefault()}
        onDrop={(e) => {
          e.preventDefault();
          selectFile(e.dataTransfer.files[0]);
        }}
        className="mt-6 flex flex-col items-center justify-center rounded-3xl border-2 border-dashed border-indigo-300 bg-white p-8 text-center cursor-pointer hover:bg-indigo-50 transition sm:mt-8 sm:p-16"
      >
        <UploadCloud size={56} className="text-indigo-600" />

       <h2 className="mt-5 text-lg font-semibold sm:text-xl">
  Sélectionne ton PDF
</h2>

<p className="mt-2 text-sm text-slate-500 sm:text-base">
  Clique ici ou glisse ton fichier
</p>

        <input
          type="file"
          accept="application/pdf"
          disabled={loading}
          className="hidden"
          onChange={(e) => {
            selectFile(e.target.files?.[0]);
            e.target.value = "";
          }}
        />

        <span className="mt-6 rounded-xl bg-indigo-600 px-6 py-3 text-white">
          Choisir un PDF
        </span>
      </label>

      {error && (
        <p className="mt-4 text-red-600">{error}</p>
      )}

      {file && (
        <>
          <div className="mt-6 flex items-center gap-4 rounded-2xl bg-white p-5 shadow-sm">
            <FileText size={32} className="text-indigo-600" />

            <div className="flex-1 min-w-0">
              <p className="font-semibold truncate">
                {file.name}
              </p>

              <p className="text-sm text-slate-500">
                {(file.size / 1024 / 1024).toFixed(2)} Mo
              </p>
            </div>

            <button
              aria-label="Supprimer le PDF"
              disabled={loading}
              onClick={() => {
                setFile(null);
                setText("");
                setPages(0);
                setError("");
              }}
            >
              <X size={20} />
            </button>
          </div>

          <button
            onClick={analyzePdf}
            disabled={loading}
            className="mt-6 w-full flex items-center justify-center gap-3 rounded-xl bg-indigo-600 py-4 font-semibold text-white hover:bg-indigo-700 disabled:opacity-50 transition"
          >
            {loading ? (
              <>
                <Loader2 className="animate-spin" />
                Analyse en cours...
              </>
            ) : (
              <>
                <Sparkles size={20} />
                Analyser mon cours
              </>
            )}
          </button>
        </>
      )}

      {text && (
        <div className="mt-8 rounded-3xl bg-white p-6 shadow-sm">
          <h2 className="text-xl font-bold text-green-600">
            ✓ PDF analysé avec succès
          </h2>

          <div className="mt-5 grid grid-cols-2 gap-4">
            <div className="rounded-xl bg-slate-100 p-4">
              <p className="text-sm text-slate-500">Pages</p>
              <p className="text-2xl font-bold">{pages}</p>
            </div>

            <div className="rounded-xl bg-slate-100 p-4">
              <p className="text-sm text-slate-500">Mots extraits</p>
              <p className="text-2xl font-bold">
                {text.trim().split(/\s+/).length}
              </p>
            </div>
          </div>

          <h3 className="mt-6 font-semibold">
            Texte extrait
          </h3>

          <div className="mt-3 max-h-80 overflow-y-auto rounded-xl bg-slate-50 p-4 whitespace-pre-wrap text-sm">
            {text}
          </div>

          <button
            onClick={handleSaveCourse}
            disabled={loading}
            className="mt-6 w-full rounded-xl bg-indigo-600 py-4 font-semibold text-white hover:bg-indigo-700 disabled:opacity-50 transition"
          >
            Enregistrer dans mes cours
           </button>
        </div>
      )}
    </div>
  );
}