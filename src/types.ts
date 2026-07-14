export type QuestionType = 'rating' | 'textarea' | 'radio';

export interface DrillDown {
  condition: (value: number) => boolean;
  id: string;
  text: string;
  type: 'radio';
  options: string[];
}

export interface Question {
  id: string;
  text: string;
  type: QuestionType;
  drillDown?: DrillDown;
}

export interface SurveyCategory {
  category: string;
  questions: Question[];
}

export type SurveyResponses = Record<string, string | number>;
