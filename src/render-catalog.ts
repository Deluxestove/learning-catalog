import type { LearningResource } from './models/learning-resource';
import { summarizeResources } from './utils/summarize-resources';

export function renderCatalog(items: LearningResource[]): string {
  const summary = summarizeResources(items);
  const rows = items
    .map(
      item =>
        `<li>${item.title}: ${item.durationMinutes} хв, ` +
        `${item.completed ? 'завершено' : 'у процесі'}</li>`
    )
    .join('');

  return `<h1>Learning Catalog</h1>
<p>Ресурсів: ${summary.count}</p>
<p>Тривалість: ${summary.totalMinutes} хв</p>
<p>Завершено: ${summary.completedCount}</p>
<ul>${rows}</ul>`;
}