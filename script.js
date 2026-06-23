const taskInput = document.getElementById("taskInput");
const category = document.getElementById("category");
const addBtn = document.getElementById("addBtn");
const taskList = document.getElementById("taskList");

addBtn.addEventListener("click", () => {
    const taskText = taskInput.value.trim();

    if (taskText === "") {
        alert("Enter a task");
        return;
    }

    const taskCard = document.createElement("div");
    taskCard.classList.add("task");

    taskCard.innerHTML = `
        <span>${taskText} (${category.value})</span>
        <button class="delete-btn">Delete</button>
    `;

    taskList.appendChild(taskCard);

    taskInput.value = "";
});

taskList.addEventListener("click", (e) => {
    if (e.target.classList.contains("delete-btn")) {
        e.target.parentElement.remove();
    }
});