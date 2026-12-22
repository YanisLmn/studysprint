export type Flashcard = {
  question: string;
  answer: string;
};

export type FlashcardDeck = {
  id: string;
  courseName: string;
  cards: Flashcard[];
};

const STORAGE_KEY = "studysprint-flashcards";

export function getFlashcardDecks(): FlashcardDeck[] {
  if (typeof window === "undefined") return [];

  const data = localStorage.getItem(STORAGE_KEY);
  return data ? JSON.parse(data) : [];
}

export function saveFlashcards(
  courseName: string,
  cards: Flashcard[]
) {
  const decks = getFlashcardDecks();

  const deck: FlashcardDeck = {
    id: crypto.randomUUID(),
    courseName,
    cards,
  };

  localStorage.setItem(
    STORAGE_KEY,
    JSON.stringify([deck, ...decks])
  );

  return deck;
}

export function deleteFlashcardDeck(id: string) {
  const decks = getFlashcardDecks();

  localStorage.setItem(
    STORAGE_KEY,
    JSON.stringify(
      decks.filter((deck) => deck.id !== id)
    )
  );
}