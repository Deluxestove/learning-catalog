import type { LearningResource } from '../models/learning-resource';

export function summarizeResources(items: LearningResource[]) {
  return {
    count: items.length,
    totalMinutes: items.reduce((sum, item) => sum + item.durationMinutes, 0),
    completedCount: items.filter(item => item.completed).length,
  };
}