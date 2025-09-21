// Elements
const taskInput = document.getElementById("taskInput");
const newTaskBtn = document.getElementById("newTask");
const taskList = document.getElementById("task-list");
const progressInner = document.getElementById("progress-inner");
const endDayBtn = document.getElementById("end-day");

// Date elements
const dayNameEl = document.getElementById("day-name");
const dayNumberEl = document.getElementById("day-number");
const monthNameEl = document.getElementById("month-name");

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

// Persist
function saveTasks() {
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

// Date setup
function setDateCard() {
  const now = new Date();
  const dayName = now.toLocaleDateString(undefined, { weekday: "long" });
  const monthName = now.toLocaleDateString(undefined, { month: "long" });
  const dayNumber = now.getDate();

  dayNameEl.textContent = dayName;
  monthNameEl.textContent = monthName;
  dayNumberEl.textContent = dayNumber;
}

// Progress
function updateProgress() {
  const total = tasks.length;
  const completed = tasks.filter(t => t.completed).length;
  const percent = total > 0 ? Math.round((completed / total) * 100) : 0;
  progressInner.style.width = percent + "%";
}

// Render
function createTaskElement(task, index) {
  const li = document.createElement("li");
  li.className = `task-item${task.completed ? " completed" : ""}`;
  li.textContent = task.text;

  li.addEventListener("click", () => {
    tasks[index].completed = !tasks[index].completed;
    saveTasks();
    renderTasks();
  });

  return li;
}

function renderTasks() {
  taskList.innerHTML = "";
  tasks.forEach((task, idx) => {
    taskList.appendChild(createTaskElement(task, idx));
  });
  updateProgress();
}

// Add task
function addTask(e) {
  e.preventDefault();
  const text = taskInput.value.trim();
  if (!text) return;
  tasks.push({ text, completed: false });
  saveTasks();
  taskInput.value = ""; // clear input
  renderTasks();
}

// Modal
const modal = document.getElementById("status-modal");
const statusText = document.getElementById("status-text");
const closeModal = document.getElementById("close-modal");

function showDailyStatus() {
  const total = tasks.length;
  const completed = tasks.filter(t => t.completed).length;
  const percent = total > 0 ? Math.round((completed / total) * 100) : 0;

  let message = "";
  if (total === 0) {
    message = "No tasks logged today, Captain! Ready to set sail tomorrow?";
  } else if (percent === 100) {
    message = `Outstanding work, Captain! You completed all ${total} tasks today. The crew is impressed!`;
  } else if (percent >= 75) {
    message = `Excellent progress, Captain! You completed ${completed} out of ${total} tasks (${percent}%). Nearly a perfect day!`;
  } else if (percent >= 50) {
    message = `Good work, Captain! You completed ${completed} out of ${total} tasks (${percent}%). Keep up the momentum!`;
  } else {
    message = `You completed ${completed} out of ${total} tasks today (${percent}%). Tomorrow is a new day to conquer the seas!`;
  }

  statusText.textContent = message;
  modal.style.display = "flex";
}

closeModal.addEventListener("click", () => (modal.style.display = "none"));
modal.addEventListener("click", (e) => {
  if (e.target === modal) modal.style.display = "none";
});

// Window controls
const minBtn = document.getElementById("min-btn");
const closeBtn = document.getElementById("close-btn");

if (minBtn) {
  minBtn.addEventListener("click", () => {
    if (window.electronAPI) {
      window.electronAPI.windowControl("minimize");
    }
  });
}

if (closeBtn) {
  closeBtn.addEventListener("click", () => {
    if (window.electronAPI) {
      window.electronAPI.windowControl("close");
    }
  });
}

// Events
newTaskBtn.addEventListener("click", addTask);
taskInput.addEventListener("keydown", (e) => {
  if (e.key === "Enter") addTask(e);
});
endDayBtn.addEventListener("click", showDailyStatus);

document.addEventListener("keydown", (e) => {
  if (e.key.toLowerCase() === "d" && !taskInput.matches(":focus")) showDailyStatus();
  if (e.key === "Escape") modal.style.display = "none";
});

// Init
setDateCard();
renderTasks();
