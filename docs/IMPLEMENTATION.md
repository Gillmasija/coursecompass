# Implementation plan

CourseCompass will keep all study-plan data in the browser. The allocation engine will use each course's credits and priority to distribute the weekly budget while showing remaining unallocated hours when no courses exist.

The interface will use three pages:

- **Dashboard**: weekly budget and allocation summary.
- **Courses**: validated course management.
- **Plan**: an explainable allocation with print-friendly output.

The build will add persistence, recoverable import/export, tests, responsive styles, and documentation in separate verified commits.
