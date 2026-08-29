const input = document.getElementById("taskInput");
const button = document.getElementById("addButton");
const list = document.getElementById("taskList");

button.addEventListener("click", () => {
    const task = input.value;

    if (task === "") return;

  const li = document.createElement("li");
li.textContent = task;

const deleteButton = document.createElement("button");
deleteButton.textContent = "Eliminar";

deleteButton.addEventListener("click", () => {
    li.remove();
});

li.appendChild(deleteButton);
list.appendChild(li);
    input.value = "";
});