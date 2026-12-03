import './style.css';
import { resources } from './data/resources';
import { renderCatalog } from './render-catalog';

const app = document.querySelector<HTMLDivElement>('#app');
if (app === null) {
  throw new Error('Контейнер #app не знайдено');
}

app.innerHTML = renderCatalog(resources);