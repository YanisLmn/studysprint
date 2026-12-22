import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
    const { text, type } = await request.json();

    if (typeof text !== "string" || !text.trim()) {
      return NextResponse.json(
        { error: "Aucun cours fourni." },
        { status: 400 }
      );
    }

    const sentences = text
      .split(/(?<=[.!?])\s+|\n+/)
      .map((s: string) => s.trim())
      .filter((s: string) => s.length > 40);

    if (type === "summary") {
      return NextResponse.json({
        success: true,
        message:
          sentences.slice(0, 10).join("\n\n") ||
          text.slice(0, 1500),
      });
    }

    if (type === "flashcards") {
      const flashcards = sentences
        .slice(0, 10)
        .map((sentence: string, index: number) => {
          const words = sentence.split(/\s+/);
          const answer = words.find(
            (word) => word.length > 7
          ) || words[0];

          const question = sentence.replace(
            answer,
            "________"
          );

          return `Flashcard ${index + 1}\nQuestion : ${question}\nRéponse : ${answer}`;
        });

      return NextResponse.json({
        success: true,
        message: flashcards.join("\n\n"),
      });
    }

    if (type === "quiz") {
      const quiz = sentences
        .slice(0, 5)
        .map((sentence: string, index: number) => {
          return `Question ${index + 1}\nCette affirmation figure-t-elle dans le cours ?\n${sentence}\nA. Vrai\nB. Faux\nCorrection : A`;
        });

      return NextResponse.json({
        success: true,
        message: quiz.join("\n\n"),
      });
    }

    return NextResponse.json(
      { error: "Type de génération invalide." },
      { status: 400 }
    );

  } catch {
    return NextResponse.json(
      { error: "Erreur du serveur." },
      { status: 500 }
    );
  }
}