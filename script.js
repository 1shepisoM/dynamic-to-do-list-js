// Wait for the DOM to fully load
document.addEventListener('DOMContentLoaded', () => {
    // Select DOM elements
    const addButton = document.getElementById('add-task-btn'); // Add Task button
    const taskInput = document.getElementById('task-input');  // Task input field
    const taskList = document.getElementById('task-list');    // UL for tasks

    // Load tasks from Local Storage
    loadTasks();

  
    // Attach Event Listeners
    

    // Event listener for Add Task button
    addButton.addEventListener('click', () => {
        const taskText = taskInput.value.trim();
        addTask(taskText);
    });

    // Event listener for pressing Enter key in input field
    taskInput.addEventListener('keypress', (event) => {
        if (event.key === 'Enter') {
            const taskText = taskInput.value.trim();
            addTask(taskText);
        }
    });

  
    // Function to add a new task
    
    function addTask(taskText, saveToLocal = true) {
        if (taskText === '') {
            alert('Please enter a task!');
            return;
        }

        
        // 1. Create new li element
        const li = document.createElement('li');
        li.textContent = taskText;

        // 2. Create Remove button
        const removeBtn = document.createElement('button');
        removeBtn.textContent = 'Remove';
        removeBtn.className = 'remove-btn';

        // 3. Assign onclick to remove task
        removeBtn.onclick = () => {
            taskList.removeChild(li);
            removeTaskFromLocal(taskText);
        };

        // 4. Append remove button to li
        li.appendChild(removeBtn);

        // 5. Append li to taskList
        taskList.appendChild(li);

        // 6. Clear the input field
        taskInput.value = '';

        
        if (saveToLocal) {
            saveTaskToLocal(taskText);
        }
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
        storedTasks.forEach(task => addTask(task, false)); 
    }
});
