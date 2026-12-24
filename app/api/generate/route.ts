import { NextResponse } from "next/server";
import { generateWithAI } from "@/lib/ai-engine";
export async function POST(request: Request) {
  try {
    const { text, type } = await request.json();

    if (typeof text !== "string" || !text.trim()) {
      return NextResponse.json(
        { error: "Aucun cours fourni." },
        { status: 400 }
      );
    }
if (
  type !== "summary" &&
  type !== "flashcards" &&
  type !== "quiz"
) {
  return NextResponse.json(
    { error: "Type de génération invalide." },
    { status: 400 }
  );
}

const aiResult = await generateWithAI(text, type);

if (aiResult !== null) {
  return NextResponse.json(aiResult);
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
      const cards = sentences
        .slice(0, 10)
        .map((sentence: string) => {
          const words = sentence.split(/\s+/);

          const answer =
            words.find((word) => word.length > 7) ||
            words[0];

          return {
            question: sentence.replace(answer, "________"),
            answer,
          };
        });

      if (cards.length === 0) {
        return NextResponse.json(
          { error: "Le cours ne contient pas assez de texte." },
          { status: 400 }
        );
      }

      return NextResponse.json({
        success: true,
        cards,
        message: `${cards.length} flashcards générées !`,
      });
    }

    if (type === "quiz") {
      const vocabulary: string[] = Array.from(
        new Set<string>(
          (text.match(/\p{L}{6,}/gu) || [])
            .map((word: string) => word.toLowerCase())
        )
      );

      function shuffle<T>(items: T[]): T[] {
        const result = [...items];

        for (let i = result.length - 1; i > 0; i--) {
          const j = Math.floor(Math.random() * (i + 1));
          [result[i], result[j]] = [result[j], result[i]];
        }

        return result;
      }

      const questions = sentences.flatMap((sentence: string) => {
        const answer = sentence.match(/\p{L}{8,}/u)?.[0];

        if (!answer) return [];

        const wrongAnswers = shuffle(
          vocabulary.filter(
            (word) => word !== answer.toLowerCase()
          )
        ).slice(0, 3);

        if (wrongAnswers.length < 3) return [];

        const options = shuffle([
          answer,
          ...wrongAnswers,
        ]);

        return [{
          question: sentence.replace(answer, "________"),
          options,
          correctAnswer: options.indexOf(answer),
        }];
      }).slice(0, 10);

      if (questions.length === 0) {
        return NextResponse.json(
          { error: "Pas assez de texte pour créer un QCM." },
          { status: 400 }
        );
      }

      return NextResponse.json({
        success: true,
        questions,
        message: `${questions.length} questions générées !`,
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