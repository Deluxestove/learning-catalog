import type { LearningResource } from '../models/learning-resource';

export interface ResourceSummary {
  count: number;
  totalMinutes: number;
  completedCount: number;
  remainingMinutes: number;
}

export function summarizeResources(items: readonly LearningResource[]): ResourceSummary {
  const totalMinutes = items.reduce((sum, item) => sum + item.durationMinutes, 0);
  const completedMinutes = items
    .filter(item => item.completed)
    .reduce((sum, item) => sum + item.durationMinutes, 0);

  return {
    count: items.length,
    totalMinutes,
    completedCount: items.filter(item => item.completed).length,
    remainingMinutes: totalMinutes - completedMinutes,
  };
}