const form = document.getElementById('todo-form');
const input = document.getElementById('todo-input');
const list = document.getElementById('todo-list');
const themeToggle = document.getElementById('theme-toggle');

function createTodoItem(text) {
  const li = document.createElement('li');
  li.className = 'todo-item';

  const checkbox = document.createElement('input');
  checkbox.type = 'checkbox';
  checkbox.className = 'todo-checkbox';
  checkbox.addEventListener('change', () => {
    li.classList.toggle('completed');
  });

  const span = document.createElement('p');
  span.className = 'todo-text';
  span.textContent = text;

  const button = document.createElement('button');
  button.className = 'delete-button';
  button.type = 'button';
  button.textContent = 'Delete';
  button.addEventListener('click', () => {
    list.removeChild(li);
  });

  li.append(checkbox, span, button);
  return li;
}

form.addEventListener('submit', (event) => {
  event.preventDefault();
  const value = input.value.trim();
  if (!value) return;

  const todoItem = createTodoItem(value);
  list.appendChild(todoItem);
  input.value = '';
  input.focus();
});

themeToggle.addEventListener('click', () => {
  const isDark = document.documentElement.classList.toggle('dark-mode');
  themeToggle.textContent = isDark ? 'Light mode' : 'Dark mode';
});
