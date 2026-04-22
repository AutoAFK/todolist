import Component from "../../Components/Component.js";
import Expanded from "../../Components/Expanded.js";
import todoManager from "../../Todo/TodoManager.js";
/**
 * @param {HTMLElement} parent
 */
export default function ProjectPage(parent) {
  const todosContainer = Component({
    type: "div",
    classList: ["container"],
  });

  const todos = todoManager.getCurrentProject().getAllTodos() || [];
  [...todos].forEach((todo) => {
    const container = Component({
      type: "div",
      classList: ["todo-container"],
    });

    const expanded = Expanded(todo.title, todo.description);

    const dueDate = Component({
      type: "div",
      textContent: `${todo.dueDate.getDay()}/${todo.dueDate.getMonth()}/${todo.dueDate.getFullYear()}`,
      classList: ["todo-dueDate"],
    });

    const status = Component({
      type: "div",
      textContent: todo.status,
      classList: ["todo-status"],
    });

    container.append(expanded, dueDate, status);
    todosContainer.append(container);
  });

  parent.append(todosContainer);
}
