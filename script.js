function addTask(){
    const taskText = document.getElementById("todo-text").value.trim();
    if (taskText === ''){
        document.getElementById("res").innerHTML = "Please enter a text";
    }
    const todoList = document.getElementById("todo-list");
    const li = document.createElement("li");
    li.className = "todo-item";

    const taskSpan = document.createElement("span");
    taskSpan.textContent = taskText;

    const deleteBtn = document.createElement("button")
    deleteBtn.textContent = "Delete"
    deleteBtn.className = "delete-btn"
    deleteBtn.onclick = function (){
        todoList.removeChild(li)
    }
    li.appendChild(taskSpan)
    li.appendChild(deleteBtn)
    todoList.appendChild(li)
}