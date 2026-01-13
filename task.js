/**
 * @typedef {object} Task
 * @property {string} id - El id de la tarea
 * @property {string} text - El texto de la tarea.
 * @property {boolean} completed - Indica si la tarea está completada.
 */

/** @type {Task[]} */
let tasks = [];

/**
 * Crea una nueva tarea
 * @param {object} payload
 * @param {string} payload.text - El texto de la tarea
 */
const addTask = (payload) => {
  const id = crypto.randomUUID();
  const newTask = { 
    id, 
    completed: false,
    ...payload 
  };
  tasks = tasks.concat(newTask);
};

/**
 * Obtiene todas las tareas
 * @returns {Task[]}
 */
const getTasks = () => {
  return tasks;
};

/**
 * Elimina una tarea
 * @param {string} id - El id de la tarea a eliminar
 */
const deleteTask = (id) => {
  tasks = tasks.filter(task => task.id !== id);
};

/**
 * Cambia el estado de completado de una tarea
 * @param {string} id - El id de la tarea
 */
const toggleTask = (id) => {
  tasks = tasks.map(task => {
    if (task.id === id) {
      return {
        ...task,
        completed: !task.completed
      };
    }
    return task;
  });
};

/**
  Guarda las tareas en el navegador
 */
const saveTasksInBrowser = () => {
  localStorage.setItem('tasks', JSON.stringify(tasks));
};

/**
 * Obtiene las tareas del navegador
 */
const getTasksFromBrowser = () => {
  const tasksFromBrowser = localStorage.getItem('tasks');
  tasks = tasksFromBrowser ? JSON.parse(tasksFromBrowser) : [];
};

const tasksService = {
  addTask,
  getTasks,
  deleteTask,
  toggleTask,
  saveTasksInBrowser,
  getTasksFromBrowser
};

export default tasksService;
