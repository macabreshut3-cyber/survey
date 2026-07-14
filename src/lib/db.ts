import { SurveyResponses } from '../types';

export interface SurveySubmission {
  id: string;
  timestamp: string;
  responses: SurveyResponses;
}

const DB_KEY = 'disney_survey_submissions';

export const saveSubmission = (responses: SurveyResponses): void => {
  const submissions = getSubmissions();
  submissions.push({
    id: crypto.randomUUID(),
    timestamp: new Date().toISOString(),
    responses
  });
  localStorage.setItem(DB_KEY, JSON.stringify(submissions));
}

export const saveMultipleSubmissions = (multipleResponses: SurveyResponses[]): void => {
  const submissions = getSubmissions();
  const newSubmissions = multipleResponses.map(responses => ({
    id: crypto.randomUUID(),
    timestamp: new Date().toISOString(),
    responses
  }));
  submissions.push(...newSubmissions);
  localStorage.setItem(DB_KEY, JSON.stringify(submissions));
}

export const getSubmissions = (): SurveySubmission[] => {
  try {
    const data = localStorage.getItem(DB_KEY);
    return data ? JSON.parse(data) : [];
  } catch (e) {
    return [];
  }
}
