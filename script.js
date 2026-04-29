const taskInput = document.getElementById('taskInput');
const addBtn = document.getElementById('addBtn');
const taskList = document.getElementById('taskList');

function addTask() {
const text = taskInput.value.trim();

if (text === "") return;

const li = document.createElement('li');
li.innerHTML = `
<span class="task-text">${text}</span>
<button class="delete-btn">Delete</button>
`;

// Toggle completion
li.querySelector('.task-text').addEventListener('click', () => {
li.classList.toggle('completed');
});

// Handle deletion
li.querySelector('.delete-btn').addEventListener('click', () => {
li.remove();
});

taskList.appendChild(li);

// Clear input and refocus
taskInput.value = "";
taskInput.focus();
}

addBtn.addEventListener('click', addTask);

taskInput.addEventListener('keypress', (e) => {
if (e.key === 'Enter') addTask();
});
