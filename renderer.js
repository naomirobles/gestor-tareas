document.getElementById('add-task').addEventListener('click', async function() {
  const task = document.getElementById('task-input').value;
  if (task) {
    try {
      await window.api.addTask(task);
      document.getElementById('task-input').value = "";
      loadTasks();
    } catch (err) {
      console.error(err);
    }
  }
});

async function loadTasks() {
  const taskList = document.getElementById('task-list');
  taskList.innerHTML = '';
  try {
    const tasks = await window.api.getTasks();
    tasks.forEach(task => {
      const li = document.createElement('li');
      li.textContent = task.task;
      taskList.appendChild(li);
    });
  } catch (err) {
    console.error(err);
  }
}

loadTasks();