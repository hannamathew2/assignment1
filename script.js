let taskInput = document.getElementById("taskInput");
let addBtn = document.getElementById("addBtn");
let taskList = document.getElementById("taskList");

function addTask() {
  let taskText = taskInput.value.trim();

  if (taskText === "") {
    alert("Please enter a task");
    return;
  }

  let li = document.createElement("li");

  let taskSpan = document.createElement("span");
  taskSpan.innerText = taskText;

  let completeBtn = document.createElement("button");
  completeBtn.innerText = "Complete";

  completeBtn.onclick = function () {
    taskSpan.classList.toggle("completed");
  };

  let deleteBtn = document.createElement("button");
  deleteBtn.innerText = "Delete";

  deleteBtn.onclick = function () {
    li.remove();
  };

  li.appendChild(taskSpan);
  li.appendChild(document.createTextNode(" "));
  li.appendChild(completeBtn);
  li.appendChild(document.createTextNode(" "));
  li.appendChild(deleteBtn);

  taskList.appendChild(li);

  taskInput.value = "";
}

addBtn.addEventListener("click", addTask);

taskInput.addEventListener("keydown", function (event) {
  if (event.key === "Enter") {
    addTask();
  }
});
