const taskInput = document.getElementById("taskInput");
const taskList = document.getElementById("taskList");

document.getElementById("date").textContent =
new Date().toDateString();

window.onload = () => {
  loadTasks();
};

taskInput.addEventListener("keypress", function(e){
  if(e.key === "Enter"){
    addTask();
  }
});

function addTask(){

  const taskText = taskInput.value.trim();

  if(taskText === ""){
    alert("Please enter a task");
    return;
  }

  createTask(taskText);
  saveTask(taskText);

  taskInput.value = "";

  updateCount();
}

function createTask(taskText){

  const li = document.createElement("li");

  const span = document.createElement("span");
  span.textContent = taskText;

  span.addEventListener("click",()=>{
    span.classList.toggle("completed");
  });

  const deleteBtn = document.createElement("button");
  deleteBtn.textContent = "Delete";
  deleteBtn.classList.add("delete-btn");

  deleteBtn.addEventListener("click",()=>{

    li.remove();

    deleteTask(taskText);

    updateCount();
  });

  li.appendChild(span);
  li.appendChild(deleteBtn);

  taskList.appendChild(li);
}

function saveTask(task){

  let tasks =
  JSON.parse(localStorage.getItem("tasks")) || [];

  tasks.push(task);

  localStorage.setItem(
    "tasks",
    JSON.stringify(tasks)
  );
}

function loadTasks(){

  let tasks =
  JSON.parse(localStorage.getItem("tasks")) || [];

  tasks.forEach(task=>{
    createTask(task);
  });

  updateCount();
}

function deleteTask(taskText){

  let tasks =
  JSON.parse(localStorage.getItem("tasks")) || [];

  tasks = tasks.filter(
    task => task !== taskText
  );

  localStorage.setItem(
    "tasks",
    JSON.stringify(tasks)
  );
}

function updateCount(){

  document.getElementById("taskCount")
  .textContent =
  "Total Tasks: " +
  document.querySelectorAll("#taskList li").length;
      }
