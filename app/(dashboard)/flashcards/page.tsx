"use client";

import { useEffect, useState } from "react";
import {
  getFlashcardDecks,
  type FlashcardDeck,
} from "@/lib/flashcards";

export default function FlashcardsPage() {
  const [decks, setDecks] = useState<FlashcardDeck[]>([]);
  const [selected, setSelected] = useState<FlashcardDeck | null>(null);
  const [index, setIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);

  useEffect(() => {
    setDecks(getFlashcardDecks());
  }, []);

  const card = selected?.cards[index];

  return (
    <div className="max-w-4xl mx-auto">
      <h1 className="text-3xl font-bold">Flashcards</h1>
      <p className="mt-2 text-slate-500">
        Révise tes cours de manière interactive.
      </p>

      {!selected ? (
        <div className="mt-8 grid gap-4 md:grid-cols-2">
          {decks.length === 0 && (
            <p>Aucune flashcard enregistrée.</p>
          )}

          {decks.map((deck) => (
            <button
              key={deck.id}
              onClick={() => {
                setSelected(deck);
                setIndex(0);
                setFlipped(false);
              }}
              className="rounded-3xl bg-white p-6 text-left shadow-sm hover:shadow-md"
            >
              <h2 className="text-xl font-bold">
                🧠 {deck.courseName}
              </h2>
              <p className="mt-2 text-slate-500">
                {deck.cards.length} flashcards
              </p>
              <p className="mt-4 font-medium text-indigo-600">
                Commencer à réviser →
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
            ← Retour aux flashcards
          </button>

          <h2 className="mt-5 text-2xl font-bold">
            {selected.courseName}
          </h2>

          <p className="mt-3 text-slate-500">
            Carte {index + 1} / {selected.cards.length}
          </p>

          <div className="mt-3 h-2 rounded-full bg-slate-200">
            <div
              className="h-2 rounded-full bg-indigo-600 transition-all"
              style={{
                width: `${((index + 1) / selected.cards.length) * 100}%`,
              }}
            />
          </div>

          <button
            onClick={() => setFlipped(!flipped)}
            className={`mt-6 flex min-h-72 w-full flex-col items-center justify-center rounded-3xl p-8 shadow-sm transition-all ${
              flipped ? "bg-green-100" : "bg-indigo-100"
            }`}
          >
            <span className="text-sm font-bold text-slate-500">
              {flipped ? "RÉPONSE" : "QUESTION"}
            </span>

            <p className="mt-6 text-xl font-bold text-slate-900">
              {flipped ? card?.answer : card?.question}
            </p>

            <span className="mt-8 text-sm text-slate-500">
              Clique pour retourner la carte
            </span>
          </button>

          <div className="mt-6 flex justify-between">
            <button
              disabled={index === 0}
              onClick={() => {
                setIndex(index - 1);
                setFlipped(false);
              }}
              className="rounded-xl bg-white px-5 py-3 disabled:opacity-40"
            >
              ← Précédente
            </button>

            <button
              disabled={index === selected.cards.length - 1}
              onClick={() => {
                setIndex(index + 1);
                setFlipped(false);
              }}
              className="rounded-xl bg-indigo-600 px-5 py-3 text-white disabled:opacity-40"
            >
              Suivante →
            </button>
          </div>
        </div>
      )}
    </div>
  );
}