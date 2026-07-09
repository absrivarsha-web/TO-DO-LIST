// ===== SELECT ELEMENTS =====

const addBtn = document.getElementById("addBtn");
const taskInput = document.getElementById("taskInput");
const category = document.getElementById("category");
const priority = document.getElementById("priority");
const dueDate = document.getElementById("dueDate");

const taskList = document.getElementById("taskList");

const total = document.getElementById("total");
const completed = document.getElementById("completed");
const pending = document.getElementById("pending");

const searchInput = document.getElementById("searchInput");
const themeBtn = document.getElementById("themeBtn");

const filters = document.querySelectorAll(".filter");

// ===== VARIABLES =====

let tasks = [];

let currentFilter = "all";

// ===== LOAD TASKS =====

const savedTasks = localStorage.getItem("tasks");

if(savedTasks){

    tasks = JSON.parse(savedTasks);

}

// ===== SAVE TASKS =====

function saveTasks(){

    localStorage.setItem("tasks",JSON.stringify(tasks));

}

// ===== DISPLAY TASKS =====

function displayTasks(){

    taskList.innerHTML="";

    let completedCount=0;

    let filteredTasks=tasks;

    if(currentFilter==="completed"){

        filteredTasks=tasks.filter(task=>task.completed);

    }

    else if(currentFilter==="pending"){

        filteredTasks=tasks.filter(task=>!task.completed);

    }

    const searchValue=searchInput.value.toLowerCase();

    filteredTasks=filteredTasks.filter(task=>

        task.name.toLowerCase().includes(searchValue)

    );

    filteredTasks.forEach(task=>{

        if(task.completed){

            completedCount++;

        }

        const li=document.createElement("li");

        li.className="task";

        if(task.completed){

            li.classList.add("completed");

        }

        li.innerHTML=`

        <div class="taskInfo">

            <span class="taskName">${task.name}</span>

            <small>

            Category : ${task.category}

            <br>

            Priority :

            <span class="${task.priority.toLowerCase()}">

            ${task.priority}

            </span>

            <br>

            Due : ${task.dueDate || "No Date"}

            </small>

        </div>

        <div class="actions">

            <button class="completeBtn"

            onclick="toggleTask(${task.id})">

            ✔

            </button>

            <button class="editBtn"

            onclick="editTask(${task.id})">

            ✏

            </button>

            <button class="deleteBtn"

            onclick="deleteTask(${task.id})">

            🗑

            </button>

        </div>

        `;

        taskList.appendChild(li);

    });

    total.innerText=tasks.length;

    completed.innerText=tasks.filter(task=>task.completed).length;

    pending.innerText=tasks.filter(task=>!task.completed).length;

}
// ===== ADD TASK =====

addBtn.addEventListener("click", () => {

    if(taskInput.value.trim() === ""){

        alert("Please enter a task.");

        return;

    }

    const task={

        id:Date.now(),

        name:taskInput.value,

        category:category.value,

        priority:priority.value,

        dueDate:dueDate.value,

        completed:false

    };

    tasks.push(task);

    saveTasks();

    displayTasks();

    taskInput.value="";

    dueDate.value="";

});

// ===== DELETE TASK =====

function deleteTask(id){

    tasks=tasks.filter(task=>task.id!==id);

    saveTasks();

    displayTasks();

}

// ===== COMPLETE TASK =====

function toggleTask(id){

    tasks=tasks.map(task=>{

        if(task.id===id){

            task.completed=!task.completed;

        }

        return task;

    });

    saveTasks();

    displayTasks();

}

// ===== EDIT TASK =====

function editTask(id){

    const task=tasks.find(task=>task.id===id);

    if(!task) return;

    const newTask=prompt("Edit Task",task.name);

    if(newTask===null) return;

    if(newTask.trim()===""){

        alert("Task cannot be empty");

        return;

    }

    task.name=newTask;

    saveTasks();

    displayTasks();

}
// ===== SEARCH =====

searchInput.addEventListener("keyup", () => {

    displayTasks();

});

// ===== FILTER =====

filters.forEach(button => {

    button.addEventListener("click", () => {

        document.querySelector(".filter.active").classList.remove("active");

        button.classList.add("active");

        currentFilter = button.dataset.filter;

        displayTasks();

    });

});

// ===== DARK MODE =====

themeBtn.addEventListener("click", () => {

    document.body.classList.toggle("dark");

});

// ===== MAKE FUNCTIONS GLOBAL =====

window.deleteTask = deleteTask;
window.toggleTask = toggleTask;
window.editTask = editTask;

// ===== INITIAL DISPLAY =====

displayTasks();