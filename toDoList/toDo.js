// const form = document.getElementById('studentForm');
// const taskInput = document.getElementById('studentName');
// const prioritySelect = document.getElementById('priority');
// const dueDateInput = document.getElementById('date');
// const taskList = document.getElementById('task_list');
// const filterButtons = document.querySelectorAll('.filters button');

// let tasks = JSON.parse(localStorage.getItem('tasks')) || [];

// function renderTasks(filter = 'all') {
//   taskList.innerHTML = '';
//   tasks
//     .filter(task => {
//       if (filter === 'all') return true;
//       if (filter === 'completed') return task.completed;
//       if (filter === 'pending') return !task.completed;
//     })
//     .forEach((task, index) => {
//       const li = document.createElement('li');
//       li.className = `task ${task.completed ? 'completed' : ''}`;
      
//       li.innerHTML = `
//         <div class="task-left">
//           <input type="checkbox" ${task.completed ? 'checked' : ''} data-index="${index}">
//           <div>
//             <div class="task-name">${task.name}</div>
//             <div class="date">${task.dueDate}</div>
//           </div>
//         </div>
//         <div class="task-right">
//           <span class="priority ${task.priority}">${task.priority}</span>
//           <button data-delete="${index}"><i class="fa fa-trash"></i></button>
//         </div>
//       `;
//       taskList.appendChild(li);
//     });
// }

// form.addEventListener('submit', e => {
//   e.preventDefault();
//   const newTask = {
//     name: taskInput.value,
//     priority: prioritySelect.value,
//     dueDate: dueDateInput.value,
//     completed: false
//   };
//   tasks.push(newTask);
//   localStorage.setItem('tasks', JSON.stringify(tasks));
//   renderTasks();
//   form.reset();
// });

// taskList.addEventListener('change', e => {
//   if (e.target.type === 'checkbox') {
//     const index = e.target.dataset.index;
//     tasks[index].completed = e.target.checked;
//     localStorage.setItem('tasks', JSON.stringify(tasks));
//     renderTasks(document.querySelector('.filters button.active').dataset.filter);
//   }
// });

// taskList.addEventListener('click', e => {
//   if (e.target.closest('button')) {
//     const index = e.target.closest('button').dataset.delete;
//     tasks.splice(index, 1);
//     localStorage.setItem('tasks', JSON.stringify(tasks));
//     renderTasks(document.querySelector('.filters button.active').dataset.filter);
//   }
// });

// filterButtons.forEach(btn => {
//   btn.addEventListener('click', () => {
//     document.querySelector('.filters button.active').classList.remove('active');
//     btn.classList.add('active');
//     renderTasks(btn.dataset.filter);
//   });
// });

// // Initial render
// renderTasks();

const form = document.getElementById('task-form');
const taskInput = document.getElementById('task-input');
const prioritySelect = document.getElementById('priority');
const dueDateInput = document.getElementById('due-date');
const taskList = document.getElementById('task-list');
const filterButtons = document.querySelectorAll('.filters button');

let tasks = JSON.parse(localStorage.getItem('tasks')) || [];

function renderTasks(filter = 'all') {
  taskList.innerHTML = '';
  tasks
    .filter(task => {
      if (filter === 'all') return true;
      if (filter === 'completed') return task.completed;
      if (filter === 'pending') return !task.completed;
    })
    .forEach((task, index) => {
      const li = document.createElement('li');
      li.className = `task ${task.completed ? 'completed' : ''}`;
      
      li.innerHTML = `
        <div class="task-left">
          <input type="checkbox" ${task.completed ? 'checked' : ''} data-index="${index}">
          <div>
            <div class="task-name">${task.name}</div>
            <div class="task-date">${task.dueDate}</div>
          </div>
        </div>
        <div class="task-right">
          <span class="priority ${task.priority}">${task.priority}</span>
          <button data-delete="${index}"><i class="fa fa-trash"></i></button>
        </div>
      `;
      taskList.appendChild(li);
    });
}

form.addEventListener('submit', e => {
  e.preventDefault();
  const newTask = {
    name: taskInput.value,
    priority: prioritySelect.value,
    dueDate: dueDateInput.value,
    completed: false
  };
  tasks.push(newTask);
  localStorage.setItem('tasks', JSON.stringify(tasks));
  renderTasks();
  form.reset();
});

taskList.addEventListener('change', e => {
  if (e.target.type === 'checkbox') {
    const index = e.target.dataset.index;
    tasks[index].completed = e.target.checked;
    localStorage.setItem('tasks', JSON.stringify(tasks));
    renderTasks(document.querySelector('.filters button.active').dataset.filter);
  }
});

taskList.addEventListener('click', e => {
  if (e.target.closest('button')) {
    const index = e.target.closest('button').dataset.delete;
    tasks.splice(index, 1);
    localStorage.setItem('tasks', JSON.stringify(tasks));
    renderTasks(document.querySelector('.filters button.active').dataset.filter);
  }
});

filterButtons.forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelector('.filters button.active').classList.remove('active');
    btn.classList.add('active');
    renderTasks(btn.dataset.filter);
  });
});

// Initial render
renderTasks();
