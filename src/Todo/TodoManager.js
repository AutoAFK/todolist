import { EventHandler, Events } from "../EventHandler/EventHandler.js";
import Project from "../Project/Project.js";
import Todo from "./Todo.js";

class TodoManager {
  #defaultProjectId; 

  constructor() {
    this.projects = new Map();
    const defaultProject = new Project("default");
    this.projects.set(defaultProject.id, defaultProject);
    this.currentProject = defaultProject;
    this.#defaultProjectId = defaultProject.id;
  }

  createProject(name) {
    const project = new Project(name);
    this.projects.set(project.id, project);
    this.currentProject = project;
    EventHandler.Notify(Events.ProjectChange, this.currentProject);
    return project.id;
  }

  deleteProject(projectId) {
    if(projectId === this.#defaultProjectId) return;
    this.projects.delete(projectId);

    if (this.currentProject.id === projectId) {
      const firstProject = this.projects.values().next().value;
      this.currentProject = firstProject || null;
      EventHandler.Notify(Events.ProjectChange, this.currentProject);
    }
  }

  getCurrentProject() {
    return this.currentProject;
  }

  addTodo(title, description, dueDate) {
    const newTodo = new Todo(title, description, dueDate);
    this.currentProject.addTodo(newTodo);
    EventHandler.Notify(Events.AddTodo, newTodo);
  }

  deleteTodo(projectId, todoId) {
    const project = this.projects.get(projectId);
    if (project) {
      project.deleteTodo(todoId);
      EventHandler.Notify(Events.RemoveTodo, { projectId, todoId });
    }
  }

  updateTodo(projectId, todoId, updates) {
    const project = this.projects.get(projectId);
    if (project) {
      project.updateTodo(todoId, updates);
      EventHandler.Notify(Events.TodoChange, { projectId, todoId });
    }
  }

  displayTodos(){
    const todos = this.currentProject.getAllTodos();
    todos.forEach(todo => {
      console.table({
        ID: todo.id,
        TITLE: todo.title,
        DESCRIPTION: todo.description,
        DUEDATE: todo.dueDate,
        STATUS: todo.status,
      })
    })
  }
}

const todoManager = new TodoManager();

export default todoManager;
