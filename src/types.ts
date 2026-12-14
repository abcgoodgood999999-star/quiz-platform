export type QuizCategory = "game" | "anime" | "movie" | "mbti" | "other";

export interface QuizOption {
  id: string;
  text: string;
  description?: string;
  resultId?: string;
  pole?: string;
}

export interface QuizQuestion {
  id: string;
  scene?: string;
  category?: string;
  text: string;
  options: QuizOption[];
}

export interface QuizResult {
  id: string;
  name: string;
  description: string;
  image?: string;
}

export interface QuizDefinition {
  id: string;
  title: string;
  description: string;
  category: QuizCategory;
  questionCount: number;
  questions: QuizQuestion[];
  results: QuizResult[];
  scoring: "balanced-result" | "mbti" | "friendship" | "custom";
  isBuiltIn: boolean;
}
