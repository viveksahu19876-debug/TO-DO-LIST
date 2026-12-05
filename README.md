# Project 02 — Interactive To-Do List with LocalStorage

Responsive task manager made with HTML5, CSS3 and vanilla JavaScript.

## Features
- Add tasks with the button or Enter key; empty tasks are ignored.
- Mark tasks complete and delete them.
- All, Active and Done filters.
- Clear completed tasks and see the remaining-task counter.
- Save and load tasks with browser localStorage.
- User text is rendered with `textContent`, not `innerHTML`.

## Run in VS Code
1. Extract this ZIP.
2. Open the extracted `InternCircle_Project02_ToDo` folder in VS Code.
3. Open `index.html` with Live Server (or open it directly in a browser).

## How data is saved and loaded
All tasks are stored in one JavaScript array. On startup, `loadTasks()` reads the JSON string from localStorage and converts it to an array using `JSON.parse()` inside `try/catch`. Whenever tasks change, `saveTasks()` converts the array to JSON with `JSON.stringify()` and stores it in localStorage. Tasks remain after a reload in the same browser on the same device.

## Test before submission
- Add a task with the button and with Enter.
- Try an empty task.
- Complete, undo and delete tasks.
- Test All, Active and Done filters.
- Clear completed tasks.
- Reload and confirm tasks remain.
- Check mobile layout and a private/incognito window.

## InternCircle submission
The guide asks for a live app link, a code link, and a short description of how data is saved and loaded. Publish the app and repository, make them viewable by anyone with the link, then submit those links in My Tasks.
