/***********************
 GET HTML ELEMENTS
************************/

// input where user types task text
let taskInput = document.getElementById("taskInput");

// input where user selects deadline date
let deadlineInput = document.getElementById("deadlineInput");                                                                                     

// ul element that will hold all tasks
let taskList = document.getElementById("taskList");


/***********************
 LOAD TASKS FROM LOCAL STORAGE
************************/

// get saved tasks from localStorage
// JSON.parse converts stored string back to array
// if nothing is stored, use empty array
let tasks = JSON.parse(localStorage.getItem("tasks")) || [];


/***********************
 SAVE TASKS TO LOCAL STORAGE
************************/

function saveTasks() {
  // convert tasks array to string and save
  localStorage.setItem("tasks", JSON.stringify(tasks));
}


/***********************
 CREATE TASK ELEMENT (UI)
************************/

function createTaskElement(task, index) {

  // create list item
  let li = document.createElement("li");

  // add class for styling
  li.classList.add("task-item");

  // create span to hold task text
  let span = document.createElement("span");

  // add class to text span
  span.className = "task-text";

  // set task text
  span.innerText = task.text;

  // if task is completed, add completed class
  if (task.completed) {
    span.classList.add("completed");
  }

  // create small element for deadline
  let deadlineSpan = document.createElement("small");
  deadlineSpan.classList.add("deadline-text");

  // show deadline or "No deadline"
  deadlineSpan.innerText = task.deadline
    ? " (Due: " + task.deadline + ")"
    : " (No deadline)";

  // create mark complete button
  let completeBtn = document.createElement("button");
  completeBtn.textContent = "Mark as Complete ✅";
  completeBtn.classList.add("complete-btn");

  // when clicked, toggle completed state
  completeBtn.onclick = function () {
         if (completeBtn.textContent.includes("Mark as Complete ✅")) {
             completeBtn.textContent = "Completed ✔️";
             span.classList.add("completed");
         } else {
             completeBtn.textContent = "Mark as Complete ✅";
             span.classList.remove("completed");
         }
         saveTasks();
  };

  // create delete button
  let deleteBtn = document.createElement("button");
  deleteBtn.textContent = "Delete task 🗑️";
  deleteBtn.classList.add("delete-btn");

  // when clicked, delete task
  deleteBtn.onclick = function () {
    deleteTask(index);
  };

  // add elements to li
  li.appendChild(span);
  li.appendChild(deadlineSpan);
  li.appendChild(completeBtn);
  li.appendChild(deleteBtn);

  // add li to ul
  taskList.appendChild(li);
}


/***********************
 DISPLAY TASKS
************************/

function displayTasks(filteredTasks = tasks) {

  // clear current list
  taskList.innerHTML = "";

  // loop through tasks and create UI
  filteredTasks.forEach((task, index) => {
    createTaskElement(task, index);
  });
}

let taskForm = document.getElementById("taskForm");



/***********************
 ADD NEW TASK
************************/

function addTask() {

  // get task text and remove extra spaces
  let taskText = taskInput.value.trim();

  // stop if input is empty
  if (taskText === "") {
    alert("Please enter a task");
    return;
  }

  // create task object
  let taskObject = {
    text: taskText,           // task description
    completed: false,         // completion status
    deadline: deadlineInput.value // deadline date
  };

  // add task to array
  tasks.push(taskObject);

  // save updated tasks
  saveTasks();

  // refresh UI
  displayTasks();

  // clear input fields
  taskInput.value = "";
  deadlineInput.value = "";
}


/***********************
 TOGGLE COMPLETE
************************/

function toggleComplete(index) {

  // change completed value (true ↔ false)
  tasks[index].completed = !tasks[index].completed;

  // save changes
  saveTasks();

  // refresh UI
  displayTasks();
}


/***********************
 DELETE TASK
************************/

function deleteTask(index) {

  // remove task from array
  tasks.splice(index, 1);

  // save updated list
  saveTasks();

  // refresh UI
  displayTasks();
}


/***********************
 FILTER TASKS BY DEADLINE
************************/

function filterTasks(type) {

  // get today's date in YYYY-MM-DD format
  let today = new Date().toISOString().split("T")[0];

  // filtered array
  let filtered = [];

  // loop through tasks
  tasks.forEach(task => {

    // show all tasks
    if (type === "all") {
      filtered.push(task);
    }

    // tasks due today
    if (type === "today" && task.deadline === today) {
      filtered.push(task);
    }

    // overdue tasks
    if (type === "overdue" && task.deadline && task.deadline < today) {
      filtered.push(task);
    }

    // upcoming tasks
    if (type === "upcoming" && task.deadline && task.deadline > today) {
      filtered.push(task);
    }
  });

  // display filtered tasks
  displayTasks(filtered);
}


/***********************
 ENTER KEY SUPPORT
************************/

// allow Enter key to add task
// listen for key presses anywhere on the page
document.addEventListener("keydown", function (event) {

  // check if Enter key was pressed
  if (event.key === "Enter") {

    // prevent default behavior (important for date input)
    event.preventDefault();

    // add the task
    addTask();
  }
});



/***********************
 INITIAL LOAD
************************/

// display tasks when page loads
displayTasks();


// quuote box functionality
const quotes = [
  "Small steps every day lead to big results.",
  "Focus on progress, not perfection.",
  "Your future depends on what you do today.",
  "Start now. Improve later.",
  "Discipline beats motivation.",
  "One task at a time."
];

let quoteIndex = 0;
const quoteText = document.getElementById("quoteText");
const quoteBox = document.getElementById("quoteBox");

function changeQuote() {

  setTimeout(() => {
    quoteIndex = (quoteIndex + 1) % quotes.length;
    quoteText.textContent = `“${quotes[quoteIndex]}”`;
  }, 100);
}

// Change quote every 6 seconds
setInterval(changeQuote, 6000);
