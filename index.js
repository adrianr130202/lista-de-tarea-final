import taskService from "./task.js";

// Selectores
const inputBox = document.querySelector('#input-box');
const inputButton = document.querySelector('#input-button');
const taskList = document.querySelector('#task-list');
const errorText = document.querySelector('#form-error');

const totalCounter = document.querySelector('#total-counter');
const completedCounter = document.querySelector('#completed-counter');
const uncompletedCounter = document.querySelector('#uncompleted-counter');


const renderTasks = () => {
  const tasks = taskService.getTasks();
  taskList.innerHTML = '';

  tasks.forEach(task => {
    const li = document.createElement('li');
    li.dataset.id = task.id;

    if (task.completed) li.classList.add('completed');

    li.innerHTML = `
      <span>${task.text}</span>
      <button class="delete-btn" aria-label="Eliminar tarea">✖</button>
      <label class="check">
        <input type="checkbox" ${task.completed ? 'checked' : ''} />
      </label>
    `;

    taskList.appendChild(li);
  });

  updateCounters();
};


// Contador
const updateCounters = () => {
  const tasks = taskService.getTasks();

  const total = tasks.length;
  const completed = tasks.filter(task => task.completed).length;
  const uncompleted = total - completed;

  totalCounter.textContent = total;
  completedCounter.textContent = completed;
  uncompletedCounter.textContent = uncompleted;
};

// Agregar Tarea
const addTask = () => {
  const text = inputBox.value.trim();

  if (!text) {
    errorText.style.display = 'block';
    return;
  }

  errorText.style.display = 'none';

 
  taskService.addTask({ text });
  taskService.saveTasksInBrowser();

  renderTasks();
  inputBox.value = '';
};

inputButton.addEventListener('click', addTask);
inputBox.addEventListener('keydown', e => e.key === 'Enter' && addTask());

// (Delegación)

taskList.addEventListener('click', e => {
  const li = e.target.closest('li');
  if (!li) return;

  const id = li.dataset.id;

  // Eliminar
  if (e.target.classList.contains('delete-btn')) {
    taskService.deleteTask(id);
  }
  // Completar
   if (e.target.type === 'checkbox') {
    taskService.toggleTask(id);
  }

  taskService.saveTasksInBrowser();
  renderTasks();
});


window.onload = () => {
  taskService.getTasksFromBrowser();
  renderTasks();
};