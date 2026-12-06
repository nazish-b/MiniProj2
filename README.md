# Task_3.1b — Animalec administration prototype

## Contents
- `index.html`: interactive administration prototype. Sponsors and Scientific Experts are integrated as navigation sections.
- `styles.css`, `app.js`: responsive styling and client-side sample interactions.
- `wireframes.html`: low-fidelity browser and mobile wireframes for both new entities.
- `mockups.html`: styled browser and mobile mockups for both new entities.
- `designs.css`: styling for the design boards.

## Run
Open `index.html` in a modern browser. No build step is required.

## Test checklist
1. Open Sponsors; verify sample rows and summary counts.
2. Add a sponsor; save and verify it appears.
3. Edit the sponsor; verify the changes.
4. Delete a sample record; confirm it disappears.
5. Search by name, email, animal, type or status.
6. Repeat steps 1–5 for Scientific experts.
7. Use the narrow browser window or mobile device to check the responsive navigation and horizontally scrollable table.
8. Open `wireframes.html` and `mockups.html` to inspect desktop and mobile representations.

## Important prototype limitations
- Data is held in JavaScript memory and resets on page refresh.
- The sign-out control is a demonstration only.
- There is no real login, authorization, database, server-side validation, or persistent storage.
- Do not use real personal data. The entries are fictional sample records.
- Production deployment requires secure authentication, role-based access control, server-side validation, privacy review and a database.

## Suggested Git commands
```bash
git init
git add .
git commit -m "Create Animalec Task 3.1b prototype"
git branch -M main
git remote add origin <your-individual-repository-url>
git push -u origin main
```
