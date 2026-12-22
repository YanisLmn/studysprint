"use client";

import { useState } from "react";
import { UploadCloud, FileText, X } from "lucide-react";

export default function UploadPage() {
  const [file, setFile] = useState<File | null>(null);
  const [error, setError] = useState("");

  function selectFile(selected?: File) {
    if (!selected) return;

    if (selected.type !== "application/pdf") {
      setError("Sélectionne un fichier PDF.");
      return;
    }

    setError("");
    setFile(selected);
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
        className="mt-8 flex flex-col items-center justify-center rounded-3xl border-2 border-dashed border-indigo-300 bg-white p-16 cursor-pointer hover:bg-indigo-50 transition"
      >
        <UploadCloud size={56} className="text-indigo-600" />

        <h2 className="mt-5 text-xl font-semibold">
          Glisse ton PDF ici
        </h2>

        <p className="mt-2 text-slate-500">
          ou clique pour sélectionner un fichier
        </p>

        <input
          type="file"
          accept="application/pdf"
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
        <div className="mt-6 flex items-center gap-4 rounded-2xl bg-white p-5 shadow-sm">
          <FileText size={32} className="text-indigo-600" />

          <div className="flex-1 min-w-0">
            <p className="font-semibold truncate">{file.name}</p>
            <p className="text-sm text-slate-500">
              {(file.size / 1024 / 1024).toFixed(2)} Mo
            </p>
          </div>

          <button onClick={() => setFile(null)}>
            <X size={20} />
          </button>
        </div>
      )}
    </div>
  );
}