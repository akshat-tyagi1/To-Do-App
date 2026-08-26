# TaskFlow

A simple Todo app built with JavaScript to practice **OOP, DOM manipulation, modules, event handling, and localStorage**.

## Features

* Create and manage multiple projects.
* Add tasks to each project.
* Add a task title, description, due date, and priority.
* Mark tasks as completed.
* Edit and delete tasks.
* Edit and delete projects.
* Switch between projects from the sidebar.
* Collapse the sidebar.
* Tasks are displayed with their due date and priority.
* Tasks and projects are saved in `localStorage`, so the data remains after refreshing the page.

## Tech Used

* HTML
* CSS
* JavaScript
* Webpack
* Lucide Icons
* `localStorage`

## Project Structure

```text
src/
├── todo.js
├── project.js
├── projectManager.js
├── storage.js
├── domController.js
├── projectView.js
└── todoView.js
```

### Main Modules

**`todo.js`**
Contains the `ToDo` class, which stores the task's title, description, due date, priority, completion status, and ID.

**`project.js`**
Contains the `Project` class and handles the todos belonging to each project.

**`projectManager.js`**
Manages projects, the active project, and operations such as creating, updating, deleting, and adding tasks.

**`storage.js`**
Handles saving and loading project data using `localStorage`.

**`domController.js`**
Connects the application logic to the UI and handles events for projects, tasks, forms, buttons, and checkboxes.

**`projectView.js` / `todoView.js`**
Responsible for rendering projects and todo cards to the page.

## What I Practiced

This project helped me practice:

* JavaScript classes and objects
* Encapsulation
* ES6 modules
* DOM manipulation
* Event listeners and event delegation
* Form handling
* `localStorage`
* JSON serialization and deserialization
* Managing application state
* Separating logic from UI rendering
* Using a bundler with Webpack

## Future Improvements

* Add task sorting and filtering.
* Add separate views for completed and pending tasks.
* Improve mobile responsiveness.
* Add task search.
* Add more advanced project/task organization.
