
document.addEventListener('DOMContentLoaded', () => {
   
    const addButton = document.getElementById('add-task-btn');
    const taskInput = document.getElementById('task-input');
    const taskList = document.getElementById('task-list');

    
    loadTasks();

    
    addButton.addEventListener('click', () => {
        const taskText = taskInput.value.trim();
        addTask(taskText);
    });

    
    taskInput.addEventListener('keypress', (event) => {
        if (event.key === 'Enter') {
            const taskText = taskInput.value.trim();
            addTask(taskText);
        }
    });

    
    function addTask(taskText, saveToLocal = true) {
        if (taskText === '') {
            alert('Please enter a task!');
            return;
        }

        
        const li = document.createElement('li');
        li.textContent = taskText;

        
        const removeBtn = document.createElement('button');
        removeBtn.textContent = 'Remove';
        removeBtn.className = 'remove-btn';

        
        removeBtn.onclick = () => {
            taskList.removeChild(li);
            removeTaskFromLocal(taskText);
        };

       
        li.appendChild(removeBtn);
        taskList.appendChild(li);

       
        if (saveToLocal) {
            saveTaskToLocal(taskText);
        }

        
        taskInput.value = '';
    }

   
    function saveTaskToLocal(taskText) {
        const tasks = JSON.parse(localStorage.getItem('tasks') || '[]');
        tasks.push(taskText);
        localStorage.setItem('tasks', JSON.stringify(tasks));
    }

   
    function removeTaskFromLocal(taskText) {
        let tasks = JSON.parse(localStorage.getItem('tasks') || '[]');
        tasks = tasks.filter(task => task !== taskText);
        localStorage.setItem('tasks', JSON.stringify(tasks));
    }

    
    function loadTasks() {
        const storedTasks = JSON.parse(localStorage.getItem('tasks') || '[]');
        storedTasks.forEach(task => addTask(task, false)); // false prevents saving again
    }
});
