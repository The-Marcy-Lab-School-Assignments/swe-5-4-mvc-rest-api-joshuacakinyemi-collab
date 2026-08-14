let id = 1;
const getId = () => id++;

const todos = [
  { id: getId(), task: 'Buy groceries', isDone: false },
  { id: getId(), task: 'Walk the dog', isDone: true },
  { id: getId(), task: 'Read a book', isDone: false },
];


module.exports.create = (task) => {
  const newTask = { id: getId(), task: task, isDone: false };
  todos.push(newTask);
  return { ...newTask };
};

module.exports.list = () => {
  return [...todos];
};

module.exports.find = (id) => {
  const todo = todos.find((t) => t.id === id);
  if (!todo) {
    return null;
  }
  return { ...todo };
};

module.exports.update = (id, isDone) => {
  const todo = todos.find((t) => t.id === id);
  if (!todo) return null;
  todo.isDone = isDone;
  return { ...todo };
};

module.exports.destroy = (id) => {
  const taskIndex = todos.findIndex((t) => t.id === id);
  if (taskIndex < 0) {
    return false;
  }
  todos.splice(taskIndex, 1);
  return true;
};
