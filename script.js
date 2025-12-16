const taskInput = document.getElementById('taskInput');
const addTaskButton = document.getElementById('addTask');
const taskList = document.getElementById('taskList');

addTaskButton.addEventListener('click', function() {
    const text = taskInput.value;
    if (text.trim() !== "") {
        addTask(text);
        taskInput.value = ""; 
        taskInput.focus();  
    } else {
        alert("Vui lòng nhập công việc!");
    }
});

function addTask(text) {
    const li = document.createElement('li');
    li.innerHTML = `
        <span class="task-text">${text}</span>
        <div class="action-btn">
            <button class="done-btn">Done</button>
            <button class="delete-btn">Delete</button>
        </div>
    `;
  
    taskList.appendChild(li);
}

taskList.addEventListener('click', function(event) {
    const target = event.target;
    const parentLi = target.closest('li'); 

    if (target.classList.contains('done-btn')) {
        const span = parentLi.querySelector('.task-text');
        span.classList.toggle('completed'); 
    }

    if (target.classList.contains('delete-btn')) {
        parentLi.remove(); 
    }
});