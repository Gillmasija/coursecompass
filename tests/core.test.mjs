import test from 'node:test';
import assert from 'node:assert/strict';
import { allocate, validateCourse } from '../public/js/core.mjs';

test('validates a complete course', () => assert.deepEqual(validateCourse({ name: ' Algebra ', credits: '3', priority: '2' }).value, { name: 'Algebra', credits: 3, priority: 2 }));
test('rejects missing course name', () => assert.match(validateCourse({ name: '', credits: 3, priority: 2 }).error, /two characters/));
test('rejects credits outside the allowed range', () => assert.match(validateCourse({ name: 'Algebra', credits: 13, priority: 2 }).error, /1 to 12/));
test('allocates every budget hour deterministically', () => { const plan = allocate([{ name: 'A', credits: 3, priority: 3 }, { name: 'B', credits: 3, priority: 1 }], 7); assert.equal(plan.reduce((sum, item) => sum + item.hours, 0), 7); assert.equal(plan[0].name, 'A'); });
test('returns no allocation for an invalid budget', () => assert.deepEqual(allocate([], 0), []));
