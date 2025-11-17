
import type { ReviewCriterion } from './types';

export const REVIEW_CRITERIA: ReviewCriterion[] = [
  { id: 'clarity', label: 'Clarity & Conciseness', description: 'Evaluates the clarity of your writing and suggests more concise phrasing.' },
  { id: 'grammar', label: 'Grammar & Spelling', description: 'Checks for grammatical errors, typos, and spelling mistakes.' },
  { id: 'argument', label: 'Argument Strength', description: 'Assesses the logical coherence and persuasive power of your arguments.' },
  { id: 'structure', label: 'Structure & Flow', description: 'Analyzes the overall organization, paragraph transitions, and logical flow.' },
  { id: 'title_suggestion', label: 'Title Suggestion', description: 'Generates alternative, impactful titles for your paper.' },
  { id: 'abstract_generation', label: 'Abstract Generation', description: 'Creates a concise and comprehensive abstract based on the paper content.' },
];
