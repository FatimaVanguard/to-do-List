// JavaScript Level 2 Module 1 Project //

// Defining variables //
let label = document.getElementById("label");
let taskCount = document.getElementById("taskCount");
let taskInput = document.getElementById("taskInput");
let addBtn = document.getElementById("addBtn");
let taskList = document.getElementById("taskList");
let message = document.getElementById("message");
let totalCardCount = document.getElementById("totalCardCount");
let completedCardCount = document.getElementById("completedCardCount");
let incompleteCardCount = document.getElementById("incompleteCardCount");
let count = 0;
let completedCount = 0;

message.textContent = "Welcome ⭐️"

addBtn.addEventListener("click", function () {
    let taskText = taskInput.value;
    if (taskText ===""){
        message.textContent = "Please enter a task.";
        return;
    }

//I didn't know I could write new class inside JavaScript, but now I do.//
let li = document.createElement("li");
li.className = "task-card";

let noteBtn = document.createElement("button");
noteBtn.className = "note-btn";
noteBtn.textContent = "+"

let noteInput = document.createElement("input");
noteInput.type = "text";
noteInput.placeholder = "Enter a note";
noteInput.className = "task-note-input";
noteInput.style.display = "none";

let taskSpan = document.createElement("span");
taskSpan.textContent = taskText;
taskSpan.className = "task-text";

let deleteBtn = document.createElement("button");
deleteBtn.textContent = "✕";
deleteBtn.className = "delete-btn";

let completeBtn = document.createElement("button");
completeBtn.className = "complete-btn";
completeBtn.textContent = "⚪️"

li.appendChild(taskSpan);
li.appendChild(completeBtn);
li.appendChild(noteInput);
li.appendChild(noteBtn)
li.appendChild(deleteBtn);
taskList.appendChild(li);

count++;
taskCount.textContent = count;
totalCardCount.textContent = count;
message.textContent = "Task added successfully! ✅";
taskInput.value ="";

deleteBtn.addEventListener("click", function () {
    li.remove();
    count--;
    taskCount.textContent = count;
    totalCardCount.textContent = count;
    message.textContent = "Task deleted.";
})

//I didn't know about the display feature, but now I do.//
noteBtn.addEventListener("click", function(){
    noteInput.style.display = "block";
    noteBtn.style.display = "none";

})

completeBtn.addEventListener("click", function () {
    completeBtn.textContent = "Done ✅";
    completedCount++;

    let incompleteCount = count - completedCount;
    completedCardCount.textContent = completedCount;
    incompleteCardCount.textContent = incompleteCount;

})
})
