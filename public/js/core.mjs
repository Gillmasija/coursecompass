export const SAMPLE = [
  { id: 'sample-1', name: 'Data storytelling', credits: 3, priority: 3 },
  { id: 'sample-2', name: 'Web foundations', credits: 4, priority: 2 },
  { id: 'sample-3', name: 'Research methods', credits: 2, priority: 1 }
];

export function validateCourse(input) {
  const name = String(input.name ?? '').trim();
  const credits = Number(input.credits);
  const priority = Number(input.priority);
  if (name.length < 2) return { error: 'Use at least two characters for the course name.' };
  if (!Number.isInteger(credits) || credits < 1 || credits > 12) return { error: 'Credits must be a whole number from 1 to 12.' };
  if (![1, 2, 3].includes(priority)) return { error: 'Choose a valid priority.' };
  return { value: { name, credits, priority } };
}

export function allocate(courses, budget) {
  const hours = Number(budget);
  if (!Array.isArray(courses) || !Number.isFinite(hours) || hours < 1) return [];
  const weighted = courses.map((course) => ({ ...course, weight: course.credits * course.priority }));
  const total = weighted.reduce((sum, course) => sum + course.weight, 0);
  if (!total) return [];
  const planned = weighted.map((course) => ({ ...course, raw: (hours * course.weight) / total }));
  const whole = planned.map((course) => ({ ...course, hours: Math.floor(course.raw) }));
  let remainder = Math.round(hours - whole.reduce((sum, course) => sum + course.hours, 0));
  whole.sort((a, b) => b.raw - b.hours - (a.raw - a.hours) || a.name.localeCompare(b.name));
  for (let index = 0; remainder > 0 && whole.length; index = (index + 1) % whole.length, remainder -= 1) whole[index].hours += 1;
  return whole.sort((a, b) => b.hours - a.hours || a.name.localeCompare(b.name));
}
