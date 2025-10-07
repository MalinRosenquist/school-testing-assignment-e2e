# ToDo App with Cypress testing

## Description

This is a simple To Do application built with React in a previous educational project. The main focus of this project has been to write robust end-to-end (E2E) tests with Cypress to verify the full user flow. I also experimented with component testing to verify individual component behavior.

The app allows users to:

- Add new todo tasks with a title, description, and priority
- Mark todos as completed or not completed (toggle)
- Remove todos, but only if they are marked as completed
- Display two pre-filled todos on startup — one completed and one not completed

## Features

- **Add todo:** <br>
  A form with inputs for title, description, and priority (low, medium, high). Validation requires both title and description.

- **Toggle todo status:** <br>
  Each todo can be toggled between "Done" and "Undo".

- **Remove todo:** <br>
  Only completed todos can be removed (the delete button is enabled only then).

- **Sorting:** <br>
  Options to sort/filter todos by status and priority.

## Testing with Cypress

### Component Tests

Component tests run in isolation and verify that each component behaves as expected.
I have written component tests for key parts of the app, such as:

- **AddTodo:** Testing form rendering, validation, and submission.
- **SortTodos:** Testing the sorting dropdown and its behavior.
- **TodoView:** Testing correct display of todos and button states.
- **TodoApp:** Testing core flows like toggling and deleting todos.

### E2E Tests

The E2E tests verify the complete user flow end-to-end:

- The app loads with two default todos (one completed, one not).
- Users can add new todos via the form.
- Users can mark todos as done and undone.
- Only completed todos can be deleted.
- Todos are saved in localStorage and persist after page reload.
- Validation prevents adding todos without title or description.

## Test screenshots

### Component Test – AddTodo

![AddTodo component tests](./screenshots/screenshot_test_addtodo.png)

### Component Test – SortTodos

![SortTodos component tests](./screenshots/screenshot_test_sorttodos.png)

### Component Test – TodoView

![TodoView component tests](./screenshots/screenshot_test_todoview.png)

### Component Test – TodoApp

![TodoApp component tests](./screenshots/screenshot_test_todoapp.png)

### E2E Test – Todo app flow

![TodoApp End to End test](./screenshots/screenshot_test_e2e.png)

## Technologies & Tools

![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![TypeScript](https://img.shields.io/badge/TypeScript-007ACC?style=for-the-badge&logo=typescript&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)
![Cypress](https://img.shields.io/badge/Tested_with-Cypress-6eae49?style=for-the-badge&logo=cypress&logoColor=white)

## Installing & testing

### Install

Clone project and navigate to folder:

```bash
git clone https://github.com/Medieinstitutet/fed24d-testning-inl2-MalinRosenquist.git
cd fed24d-testning-inl2-MalinRosenquist
```

Install all dependencies:

```bash
npm install
```

### Testing

Start the development server since the E2E tests rely on localhost:

```bash
npm run dev
```

Open the Cypress Test Runner to run tests visually:

```bash
npx cypress open
```

Run tests headlessly in the terminal:

```bash
npx cypress run
```

## Author

- [Malin Rosenquist](https://www.github.com/malinrosenquist)

Feel free to reach out if you have questions or feedback!
