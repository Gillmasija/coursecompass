const KEY = 'coursecompass-v1';
const fallback = { courses: [], budget: 10 };

export function load() {
  try {
    const value = JSON.parse(localStorage.getItem(KEY));
    if (!value || !Array.isArray(value.courses)) return { ...fallback };
    return { courses: value.courses, budget: Number(value.budget) || 10 };
  } catch { return { ...fallback, error: 'Saved data could not be read. A fresh workspace is shown.' }; }
}

export function save(state) {
  try { localStorage.setItem(KEY, JSON.stringify(state)); return true; }
  catch { return false; }
}
