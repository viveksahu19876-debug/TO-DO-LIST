const STORAGE_KEY = "taskflow_tasks";
let tasks = loadTasks();
let currentFilter = "all";
const form = document.getElementById("form");
const input = document.getElementById("text");
const list = document.getElementById("list");
const count = document.getElementById("count");
const allCount = document.getElementById("all-count");
const emptyState = document.getElementById("empty-state");

function loadTasks() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
    return Array.isArray(saved) ? saved : [];
  } catch (error) { return []; }
}
function saveTasks() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
}
function render() {
  list.replaceChildren();
  const visible = tasks.filter(task => currentFilter === "all" || (currentFilter === "active" && !task.done) || (currentFilter === "done" && task.done));
  visible.forEach(task => {
    const item = document.createElement("li");
    item.className = `task-item${task.done ? " done" : ""}`;
    item.dataset.id = String(task.id);
    const checkbox = document.createElement("input");
    checkbox.type = "checkbox"; checkbox.className = "task-check"; checkbox.checked = task.done;
    checkbox.dataset.action = "toggle"; checkbox.setAttribute("aria-label", "Mark task complete");
    const label = document.createElement("span");
    label.className = "task-text"; label.textContent = task.text;
    const del = document.createElement("button");
    del.type = "button"; del.className = "delete-button"; del.textContent = "Delete"; del.dataset.action = "delete";
    item.append(checkbox, label, del); list.append(item);
  });
  const left = tasks.filter(task => !task.done).length;
  count.textContent = `${left} ${left === 1 ? "task" : "tasks"} left`;
  allCount.textContent = String(tasks.length);
  emptyState.hidden = visible.length > 0;
  emptyState.querySelector("h3").textContent = tasks.length ? "No tasks in this filter" : "Nothing on your list yet";
  emptyState.querySelector("p").textContent = tasks.length ? "Try another filter to see your tasks." : "Add your first task and make it happen.";
  document.querySelectorAll(".filter").forEach(button => {
    const active = button.dataset.filter === currentFilter;
    button.classList.toggle("active", active);
    button.setAttribute("aria-pressed", String(active));
  });
}
form.addEventListener("submit", event => {
  event.preventDefault();
  const text = input.value.trim();
  if (!text) { input.focus(); return; }
  tasks.push({ id: Date.now() + Math.random(), text, done: false });
  input.value = ""; currentFilter = "all"; saveTasks(); render(); input.focus();
});
// Event delegation: one listener handles task delete actions.
list.addEventListener("click", event => {
  const target = event.target.closest('[data-action="delete"]');
  if (!target) return;
  const id = Number(target.closest("li").dataset.id);
  tasks = tasks.filter(task => task.id !== id);
  saveTasks(); render();
});
list.addEventListener("change", event => {
  const target = event.target.closest('[data-action="toggle"]');
  if (!target) return;
  const id = Number(target.closest("li").dataset.id);
  const task = tasks.find(entry => entry.id === id);
  if (task) { task.done = target.checked; saveTasks(); render(); }
});
document.querySelector(".filters").addEventListener("click", event => {
  const button = event.target.closest("[data-filter]");
  if (!button) return;
  currentFilter = button.dataset.filter; render();
});
document.getElementById("clear-completed").addEventListener("click", () => {
  tasks = tasks.filter(task => !task.done); saveTasks(); render();
});
document.getElementById("year").textContent = new Date().getFullYear();
render();
