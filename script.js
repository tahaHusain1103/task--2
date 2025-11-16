// Get DOM elements
const taskInput = document.getElementById('taskInput');
const addBtn = document.getElementById('addBtn');
const taskList = document.getElementById('taskList');
const taskCount = document.getElementById('taskCount');

// Array to store tasks
let tasks = [];

// Add event listener to Add button
addBtn.addEventListener('click', addTask);

// Allow Enter key to add task
taskInput.addEventListener('keypress', function(event) {
    if (event.key === 'Enter') {
        addTask();
    }
});

// Function to add a new task
function addTask() {
    const taskText = taskInput.value.trim();
    
    // Validate input
    if (taskText === '') {
        alert('Please enter a task!');
        return;
    }
    
    // Create task object with unique ID
    const task = {
        id: Date.now(),
        text: taskText,
        completed: false
    };
    
    // Add to tasks array
    tasks.push(task);
    
    // Clear input field
    taskInput.value = '';
    
    // Update UI
    renderTasks();
}

// Function to render all tasks
function renderTasks() {
    // Clear the list
    taskList.innerHTML = '';
    
    // Loop through tasks and create list items
    tasks.forEach(function(task) {
        // Create list item
        const li = document.createElement('li');
        li.className = 'task-item';
        li.setAttribute('data-id', task.id);
        
        // Add completed class if task is done
        if (task.completed) {
            li.classList.add('completed');
        }
        
        // Create task text span
        const taskTextSpan = document.createElement('span');
        taskTextSpan.className = 'task-text';
        taskTextSpan.textContent = task.text;
        
        // Toggle complete on text click
        taskTextSpan.addEventListener('click', function() {
            toggleComplete(task.id);
        });
        
        // Create buttons container
        const buttonsDiv = document.createElement('div');
        buttonsDiv.className = 'task-buttons';
        
        // Create Complete button
        const completeBtn = document.createElement('button');
        completeBtn.className = 'complete-btn';
        completeBtn.textContent = task.completed ? 'Undo' : 'Complete';
        completeBtn.addEventListener('click', function() {
            toggleComplete(task.id);
        });
        
        // Create Delete button
        const deleteBtn = document.createElement('button');
        deleteBtn.className = 'delete-btn';
        deleteBtn.textContent = 'Delete';
        deleteBtn.addEventListener('click', function() {
            deleteTask(task.id);
        });
        
        // Append buttons to container
        buttonsDiv.appendChild(completeBtn);
        buttonsDiv.appendChild(deleteBtn);
        
        // Append elements to list item
        li.appendChild(taskTextSpan);
        li.appendChild(buttonsDiv);
        
        // Append list item to task list
        taskList.appendChild(li);
    });
    
    // Update task count
    updateTaskCount();
}

// Function to toggle task completion
function toggleComplete(taskId) {
    // Find task in array
    const task = tasks.find(function(t) {
        return t.id === taskId;
    });
    
    // Toggle completed status
    if (task) {
        task.completed = !task.completed;
        renderTasks();
    }
}

// Function to delete a task
function deleteTask(taskId) {
    // Filter out the task with matching ID
    tasks = tasks.filter(function(task) {
        return task.id !== taskId;
    });
    
    // Update UI
    renderTasks();
}

// Function to update task count
function updateTaskCount() {
    taskCount.textContent = tasks.length;
}

// Initial render (empty list)
renderTasks();
