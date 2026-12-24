export type GenerationType =
  | "summary"
  | "flashcards"
  | "quiz";

export const prompts = {
  summary: `
    Crée une fiche de révision en français.
    Organise les notions importantes par thème.
    Explique les définitions essentielles.
    Ignore les sommaires et les numéros de pages.
    N'invente aucune information.
  `,

  flashcards: `
    Crée 10 flashcards pédagogiques.
    Pose de véritables questions de compréhension.
    Fournis des réponses courtes et précises.
    Utilise uniquement le contenu du cours.
    Retourne un tableau JSON contenant
    question et answer.
  `,

  quiz: `
    Crée 10 questions de compréhension.
    Propose 4 réponses par question.
    Une seule réponse doit être correcte.
    Explique pourquoi elle est correcte.
    Retourne un tableau JSON contenant
    question, options, correctAnswer et explanation.
    correctAnswer doit être un indice de 0 à 3.
  `,
};