/*
Implement a class `Todo` having below methods:

- add(todo): adds todo to list of todos
- remove(indexOfTodo): remove todo from the list of todos
- update(index, updatedTodo): update todo at give index
- getAll: returns all todos
- get(indexOfTodo): returns todo at given index
- clear: deletes all todos

Once you've implemented the logic, test you code by running it.
*/

class Todo {
  constructor() {
    this.todoList = [];
  }

  // add: add a todo
  add(todo) {
    if (typeof todo !== "string") {
      todo += "";
    }
    this.todoList.push(todo);
  }

  // update: update a todo
  update(index, updatedTodo) {
    if (index >= 0 && index < this.todoList.length) {
      this.todoList[index] = updatedTodo;
    }
  }

  // remove: remove a todo
  remove(index) {
    if (index >= 0 && index < this.todoList.length) {
      this.todoList.splice(index, 1);
    }
  }

  // getAll: returns all todos
  getAll() {
    return this.todoList;
  }

  // get: get a specific todo
  get(index) {
    if (index >= 0 && index < this.todoList.length) {
      return this.todoList.at(index);
    } else {
      return "";
    }
  }

  // clear: delete all the todos
  clear() {
    // previous array will be de-allocated by the garbage collector.
    this.todoList = [];
    // or this.todoList.length = 0 ;
  }
}

let todo = new Todo();

todo.add("1. hello world");
todo.add("2. coding is fun");
todo.add("3 C++");
todo.add("4. Rust");

console.log(todo.getAll());

todo.remove(0);

console.log(todo.getAll());

todo.remove(1);
console.log(todo.getAll());

todo.update(0, "Rust");
console.log(todo.getAll());

todo.clear(); // removing all the todos
console.log(todo.getAll());
