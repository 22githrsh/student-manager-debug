# Student Manager — React Debugging Assignment

A beginner-level React CRUD application with intentional bugs for students to debug.

## Project structure

```text
student-manager-debug/
├── index.html
├── package.json
├── README.md
└── src/
    ├── App.jsx
    └── main.jsx
```

## Run the project

**Requirements:** Node.js and npm installed.

1. Extract this ZIP file.
2. Open the `student-manager-debug` folder in VS Code.
3. Open the terminal in that folder.
4. Install dependencies:

   ```bash
   npm install
   ```

5. Start the development server:

   ```bash
   npm run dev
   ```

6. Open the local URL shown in the terminal (usually `http://localhost:5173`).

## Your task

The UI is already created. Debug the React code in `src/App.jsx` so these features work:

- Add a student
- Display the student list
- Edit a student's name
- Update the selected student
- Delete the selected student
- Keep the total student count correct

## Rules

- Make changes only in `src/App.jsx`.
- Do not redesign the UI.
- Do not install additional libraries.
- Do not use an API, backend, or database.
- Use React state and event handlers.

## Test cases

- Add a new student.
- Try submitting an empty name.
- Edit Rahul's name.
- Edit Priya's name.
- Delete Aman.
- Check the total count after adding and deleting students.

## Submission

Submit your corrected `src/App.jsx` and explain the bugs you found.
