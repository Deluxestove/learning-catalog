import type { LearningResource } from '../models/learning-resource';

export const resources: LearningResource[] = [
  { id: 1, title: 'JavaScript basics', category: 'language', durationMinutes: 60, completed: true },
  {
    id: 2,
    title: 'TypeScript interfaces',
    category: 'language',
    durationMinutes: 45,
    completed: false,
    description: 'Опис структури об’єктів, необов’язкових полів і readonly-властивостей.',
  },
  { id: 3, title: 'Vite and npm', category: 'tool', durationMinutes: 30, completed: false },
];