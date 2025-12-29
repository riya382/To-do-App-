
document.addEventListener("DOMContentLoaded", () => {

    const input = document.querySelector(".rect input");
    const addIcon = document.querySelector(".rect Button");
    const tasksDiv = document.querySelector(".tasks");

    addIcon.addEventListener("click", () => {
        const taskText = input.value.trim();
        if (taskText === "") return;

        const task = document.createElement("div");
        task.className = "task";

        const text = document.createElement("span");
        text.textContent = taskText;

        const delIcon = document.createElement("span");
        delIcon.textContent = "🗑️";
        delIcon.className = "delete-icon";


        delIcon.addEventListener("click", () => {
            task.remove();
        });

        task.appendChild(text);
        task.appendChild(delIcon);
        tasksDiv.appendChild(task);

        input.value = "";
    });

});
