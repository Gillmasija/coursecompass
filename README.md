# CourseCompass

CourseCompass is a browser-local course-load planner for learners who need to turn a busy week into an achievable study plan.

## What it does

- Adds courses with credits and a low, medium, or high priority.
- Converts those choices and a weekly study budget into an explainable whole-hour allocation.
- Keeps data in the current browser and supports a small JSON backup/restore flow.
- Offers dashboard, course workspace, and printable weekly-plan pages.

## Run locally

No installation is required for the static interface. Build a local distribution with:

```text
npm test
npm run lint
npm run build
```

Open `dist/index.html` in a browser after building.

## Design decisions

The planner assigns a course weight of `credits × priority`, then distributes all whole available hours by that weight. Largest remaining fractional shares receive the final hours, making a plan deterministic and ensuring its total matches the budget.

Data is intentionally stored only in `localStorage`: this keeps the tool account-free and private-by-default, but it has no cross-device sync. Export a backup before clearing browser data.

## Limitations

CourseCompass does not schedule dates, send reminders, integrate a calendar, encrypt stored data, or make claims about the ideal study time for any course. It is a planning aid, not a grading or academic-advice system.
