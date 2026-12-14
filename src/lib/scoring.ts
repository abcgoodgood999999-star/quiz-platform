import type { QuizDefinition } from "../types";

export interface ScoreEntry {
  resultId: string;
  score: number;
}

/**
 * Counts selected result IDs for a result-based quiz.
 * Specialized MBTI and friendship scoring will be added with their source data.
 */
export function scoreResultQuiz(
  quiz: Pick<QuizDefinition, "results">,
  answers: string[],
): ScoreEntry[] {
  const counts = new Map(quiz.results.map((result) => [result.id, 0]));

  for (const answer of answers) {
    if (counts.has(answer)) {
      counts.set(answer, (counts.get(answer) ?? 0) + 1);
    }
  }

  return quiz.results.map((result) => ({
    resultId: result.id,
    score: counts.get(result.id) ?? 0,
  }));
}
