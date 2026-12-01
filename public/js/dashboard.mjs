import { allocate } from './core.mjs';
import { load } from './store.mjs';
const state = load(); const allocation = allocate(state.courses, state.budget);
document.querySelector('#weekly-hours').textContent = state.budget;
document.querySelector('#course-count').textContent = state.courses.length;
document.querySelector('#allocated-hours').textContent = `${allocation.reduce((sum, item) => sum + item.hours, 0)}h`;
const preview = document.querySelector('#allocation-preview');
if (allocation.length) preview.className = '', preview.innerHTML = allocation.slice(0, 3).map((item) => `<article class="plan-row"><div><strong>${item.name}</strong><p>${item.credits} credits · priority ${item.priority}</p></div><strong>${item.hours}h</strong></article>`).join('');
