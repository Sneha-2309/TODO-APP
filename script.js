const taskInput = document.getElementById('taskInput');
const addBtn = document.getElementById('addBtn');
const taskList = document.getElementById('taskList');
const emptyState = document.getElementById('emptyState');

function updateEmptyState() {
  emptyState.classList.toggle('hidden', taskList.children.length > 0);
}

function addTask() {
  const text = taskInput.value.trim();
  if (text === '') {
    taskInput.focus();
    return;
  }

  const li = document.createElement('li');

  const span = document.createElement('span');
  span.classList.add('task-text');
  span.textContent = text;
  span.addEventListener('click', () => {
    li.classList.toggle('completed');
  });

  const removeBtn = document.createElement('button');
  removeBtn.classList.add('remove-btn');
  removeBtn.textContent = '✕';
  removeBtn.addEventListener('click', () => {
    li.remove();
    updateEmptyState();
  });

  li.appendChild(span);
  li.appendChild(removeBtn);
  taskList.appendChild(li);

  taskInput.value = '';
  taskInput.focus();
  updateEmptyState();
}

addBtn.addEventListener('click', addTask);

taskInput.addEventListener('keydown', (e) => {
  if (e.key === 'Enter') {
    addTask();
  }
});

updateEmptyState();
