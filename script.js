let tasks = [];

function addTask() {

    let input = document.getElementById("taskInput");
    let taskText = input.value.trim();

    if (taskText === "") {
        alert("Please enter a task");
        return;
    }

    let task = {
        text: taskText,
        completed: false
    };

    tasks.push(task);

    input.value = "";

    displayTasks();
}

function displayTasks() {

    let list = document.getElementById("taskList");

    list.innerHTML = "";

    for (let i = 0; i < tasks.length; i++) {

        let li = document.createElement("li");

        let span = document.createElement("span");
        span.innerText = tasks[i].text;

        if (tasks[i].completed) {
            span.classList.add("completed");
        }

        let buttonDiv = document.createElement("div");
        buttonDiv.className = "btn-group";

        let doneBtn = document.createElement("button");
        doneBtn.innerText = "Done";

        doneBtn.onclick = function () {
            tasks[i].completed = !tasks[i].completed;
            displayTasks();
        };

        let editBtn = document.createElement("button");
        editBtn.innerText = "Edit";

        editBtn.onclick = function () {

            let newText = prompt("Edit Task", tasks[i].text);

            if (newText !== null && newText.trim() !== "") {
                tasks[i].text = newText;
                displayTasks();
            }
        };

        let deleteBtn = document.createElement("button");
        deleteBtn.innerText = "Delete";

        deleteBtn.onclick = function () {
            tasks.splice(i, 1);
            displayTasks();
        };

        buttonDiv.appendChild(doneBtn);
        buttonDiv.appendChild(editBtn);
        buttonDiv.appendChild(deleteBtn);

        li.appendChild(span);
        li.appendChild(buttonDiv);

        list.appendChild(li);
    }
}

document.getElementById("taskInput").addEventListener("keypress", function(event) {

    if (event.key === "Enter") {
        addTask();
    }

});