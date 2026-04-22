import ProjectPage from "./Pages/ProjectPage/ProjectPage.js";
import { TodoStatus } from "./Todo/Todo.js";
import todoManager from "./Todo/TodoManager.js";

// Create project
todoManager.createProject("Test");
// Add todos
todoManager.addTodo("Hello", "hello world test", new Date(Date.now() + 7 * 24 * 60 * 60 * 1000))
todoManager.addTodo("Hello 2", "hello world test 2", new Date(Date.now() + 1 * 24 * 60 * 60 * 1000))
// Display todos
todoManager.displayTodos();


// TODO: Move the entire testing to a testing file.

// Change status and delete todos
// const todos = todoManager.getCurrentProject().getAllTodos();
// todoManager.updateTodo(todoManager.currentProject.id, todos[0].id, {status: TodoStatus.Complete});
// todoManager.deleteTodo(todoManager.currentProject.id,todos[1].id);
// todoManager.displayTodos();

// console.log("Once")
// Delete project and see if I get default project
// todoManager.deleteProject(todoManager.currentProject.id);
// console.log(todoManager.currentProject);

// console.log("Twice")
// todoManager.deleteProject(todoManager.currentProject.id);
// console.log(todoManager.currentProject);

const content = document.querySelector("#content");
ProjectPage(content);