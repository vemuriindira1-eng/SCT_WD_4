let currentFilter = "all";

function addTask(){

  const taskInput = document.getElementById("taskInput");
  const taskDate = document.getElementById("taskDate");

  const text = taskInput.value.trim();
  const date = taskDate.value;

  if(text === ""){
    alert("Please enter a task");
    return;
  }

  const taskList = document.getElementById("taskList");
  const emptyState = document.getElementById("emptyState");

  if(emptyState){
    emptyState.style.display = "none";
  }

  const task = document.createElement("div");
  task.className = "task";

  task.innerHTML = `

    <div class="left">

      <input type="checkbox" class="check">

      <div>

        <div class="task-title">${text}</div>

        <div class="task-time">
          ${date ? "⏰ " + formatDate(date) : "No deadline"}
        </div>

      </div>

    </div>

    <div class="right">

      <button class="action-btn edit-btn">
        ✏ Edit
      </button>

      <button class="action-btn delete-btn">
        🗑 Delete
      </button>

    </div>

  `;

  taskList.appendChild(task);

  const checkbox = task.querySelector(".check");
  const editBtn = task.querySelector(".edit-btn");
  const deleteBtn = task.querySelector(".delete-btn");

  checkbox.addEventListener("change", () => {
    task.classList.toggle("completed");
    updateCount();
    applyFilter();
  });

  editBtn.addEventListener("click", () => {

    const title = task.querySelector(".task-title");

    const updated = prompt("Edit your task", title.innerText);

    if(updated && updated.trim() !== ""){
      title.innerText = updated;
    }

  });

  deleteBtn.addEventListener("click", () => {

    task.remove();

    updateCount();

    checkEmpty();

  });

  taskInput.value = "";
  taskDate.value = "";

  updateCount();

  applyFilter();
}

function formatDate(date){

  const d = new Date(date);

  return d.toLocaleString();
}

function updateCount(){

  const total = document.querySelectorAll(".task").length;

  document.getElementById("taskCount").innerText =
    `${total} Task${total !== 1 ? "s" : ""}`;
}

function checkEmpty(){

  const tasks = document.querySelectorAll(".task");

  const emptyState = document.getElementById("emptyState");

  if(tasks.length === 0){
    emptyState.style.display = "block";
  }
}

function filterTasks(type, button){

  currentFilter = type;

  document.querySelectorAll(".filter-btn")
    .forEach(btn => btn.classList.remove("active"));

  button.classList.add("active");

  applyFilter();
}

function applyFilter(){

  const tasks = document.querySelectorAll(".task");

  tasks.forEach(task => {

    const completed = task.classList.contains("completed");

    switch(currentFilter){

      case "completed":
        task.style.display = completed ? "flex" : "none";
        break;

      case "pending":
        task.style.display = !completed ? "flex" : "none";
        break;

      default:
        task.style.display = "flex";
    }

  });

}