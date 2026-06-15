const { program } = require("commander");
const fs = require("fs");
const path = require("path");

const DB_PATH = path.join(__dirname, "todos.json");

function readTodos() {
  if (!fs.existsSync(DB_PATH)) fs.writeFileSync(DB_PATH, JSON.stringify([]));
  return JSON.parse(fs.readFileSync(DB_PATH, "utf-8"));
}

function writeTodos(todos) {
  fs.writeFileSync(DB_PATH, JSON.stringify(todos, null, 2));
}

function nextId(todos) {
  if (todos.length === 0) return 1;
  return Math.max(...todos.map((t) => t.id)) + 1;
}

program.name("todo-cli").version("1.0.0");

program
  .command("show")
  .description("Show all todos")
  .action(() => {
    const todos = readTodos();
    if (todos.length === 0) {
      console.log("List is empty.");
      return;
    }
    console.log(JSON.stringify(todos, null, 2));
  });

program
  .command("add <todoName>")
  .description("Add a new todo")
  .action((todoName) => {
    const todos = readTodos();
    const newTodo = {
      id: nextId(todos),
      title: todoName,
      isDone: false,
      createdAt: new Date().toISOString(),
    };
    todos.push(newTodo);
    writeTodos(todos);
    console.log(JSON.stringify(newTodo, null, 2));
  });

program
  .command("delete <todoId>")
  .description("Delete a todo by id")
  .action((todoId) => {
    const id = parseInt(todoId);
    const todos = readTodos();
    const index = todos.findIndex((t) => t.id === id);
    if (index === -1) {
      console.log(`Todo with id=${id} not found.`);
      process.exit(1);
    }
    const deleted = todos.splice(index, 1)[0];
    writeTodos(todos);
    console.log(JSON.stringify(deleted, null, 2));
  });

program
  .command("update <todoId>")
  .description("Update a todo by id")
  .option("--name <todoName>", "Update the title")
  .option("--done <value>", "Update the status (true/false)")
  .action((todoId, opts) => {
    const id = parseInt(todoId);
    const todos = readTodos();
    const todo = todos.find((t) => t.id === id);
    if (!todo) {
      console.log(`Todo with id=${id} not found.`);
      process.exit(1);
    }
    if (opts.name) todo.title = opts.name;
    if (opts.done !== undefined) todo.isDone = opts.done === "true";
    todo.updatedAt = new Date().toISOString();
    writeTodos(todos);
    console.log(JSON.stringify(todo, null, 2));
  });

program.parse(process.argv);