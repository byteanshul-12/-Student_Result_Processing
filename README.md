# GradeGlow — Student Result Processing System

A beginner-friendly student result portal built with plain **HTML, CSS and JavaScript**. It has no backend, no build step and no dependencies: open `index.html` in a browser and it works.

## Features
- **Dashboard**: total students, passed, needs support and class average, plus a pass-rate donut chart and the five most recent records
- **Students**: add, edit and delete students; search by name or roll number
- **Results**: subject-wise marks register with grade and pass/fail status
- **Report cards**: a printable report for each student (**Print / Save PDF**)
- Total, percentage, grade and pass/fail are calculated automatically
- Validation: all fields required, marks between 0 and 100, roll numbers must be unique
- Dark mode, which is remembered between visits
- Responsive layout with a collapsible sidebar on mobile
- Data is saved in the browser's `localStorage`

## Getting started
1. Download or extract the project folder.
2. Open `index.html` in any modern browser.

You can also open the folder in VS Code and use the **Live Server** extension (**Go Live**) so the page reloads automatically when you edit files.

No Java, database, server or installation is needed.

## Project structure
```
.
├── index.html     # Page layout: sidebar, the four pages and the modals
├── css/
│   └── style.css  # Styling, dark theme, animations, responsive and print rules
└── js/
    └── app.js     # Data storage, result calculations, rendering and event handling
```

## How results are calculated
Each student has marks out of 100 in five subjects: Mathematics, English, Physics, Chemistry and Computer Science.

- **Total** = sum of the five marks (out of 500)
- **Percentage** = total ÷ 5
- **Status**: **PASS** only if *every* subject mark is at least 40; otherwise **FAIL**

| Percentage   | Grade |
|--------------|-------|
| 90–100       | A+    |
| 80–89.99     | A     |
| 70–79.99     | B     |
| 60–69.99     | C     |
| 40–59.99     | D     |
| Below 40     | F     |

Grade and status are worked out separately, so a student can have a D grade overall and still FAIL because one subject is below 40.

To change the grade boundaries or the pass mark, edit the `calc()` function in `js/app.js`.

## Data storage
Records are stored in the browser under the `localStorage` key `gradeglow_students_v1`, and the dark-mode setting under `gradeglow_dark`. Each record looks like this:

```json
{
  "id": 1765612345678,
  "name": "Aanya Sharma",
  "roll": "CSE024",
  "semester": "B.Tech CSE · Semester 3",
  "maths": 88, "english": 92, "physics": 75, "chemistry": 81, "computer": 95
}
```

Things to know:
- Data stays in the browser and on the device where it was entered. It is not shared between browsers or computers.
- Clearing the browser's site data deletes every saved record.
- To start fresh, run `localStorage.removeItem('gradeglow_students_v1')` in the browser console and reload the page.

For a real multi-user college system, replace `localStorage` with a backend and a database (for example Java with MySQL).

## Printing report cards
Open **Report card**, choose a student, then click **Print / Save PDF**. The print stylesheet hides the sidebar and buttons so only the report card is printed. Pick "Save as PDF" in the print dialog to get a PDF file.

## Tech
- HTML5, CSS3 (custom properties, grid, flexbox, keyframe animations), vanilla JavaScript (ES2020)
- Google Fonts: *Outfit* and *DM Sans* (needs an internet connection; without one the page falls back to system fonts)
