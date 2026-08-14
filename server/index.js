const express = require('express');
const path = require('path');

const app = express();
const pathToFrontend = path.join(__dirname, '../frontend');


const taskControllers = require('./controllers/todocontrollers');

////////////////////////
// Middleware
////////////////////////

const logRoutes = (req, res, next) => {
  const time = (new Date()).toLocaleString();
  console.log(`${req.method}: ${req.originalUrl} - ${time}`);
  next();
};

app.use(logRoutes);
app.use(express.static(pathToFrontend));
app.use(express.json());

////////////////////////
// In-Memory Database
////////////////////////


// // Increments and returns a unique id each time it is called.
// let id = 1;
// const getId = () => id++;

// // Seed data — do not remove
// const todos = [
//   { id: getId(), task: 'Buy groceries', isDone: false },
//   { id: getId(), task: 'Walk the dog', isDone: true },
//   { id: getId(), task: 'Read a book', isDone: false },
// ];

// ////////////////////////
// // Endpoints
// ////////////////////////

app.get('/api/todos', taskControllers.taskslist);
app.get('/api/todos/:id', taskControllers.getTaskById);
app.post('/api/todos', taskControllers.createTask);
app.patch('/api/todos/:id', taskControllers.updateTask);
app.delete('/api/todos/:id', taskControllers.deleteTask);

app.use((req, res) => {
  if (req.originalUrl.startsWith('/api')) {
    return res.status(404).json({ message: 'API route not found' });
  }
  res.sendFile(path.join(pathToFrontend, 'index.html'));
});

const port = 8080;
app.listen(port, () => console.log(`Listening at http://localhost:${port}`));
