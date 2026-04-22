import Component from "../../Components/Component.js";
import Expanded from "../../Components/Expanded.js";
import { TodoStatus } from "../../Todo/Todo.js";
import todoManager from "../../Todo/TodoManager.js";
/**
 * @param {HTMLElement} parent
 */
export default function ProjectPage(parent) {
  const projectTitle = Component({
    type: "h1",
    textContent: todoManager.getCurrentProject().name,
    classList: ["project-title"],
  });

  const todosContainer = Component({
    type: "div",
    classList: ["container"],
  });

  renderTodos(todosContainer);

  parent.append(projectTitle, todosContainer);
}

function renderTodos(parent) {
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

    const status = renderStatusSelection(todo.status);

    container.append(expanded, dueDate, status);
    parent.append(container);
  });
}

function renderStatusSelection(currentStatus) {
  const select = Component({
    type: "select",
    classList: ["todo-status"],
  });

  for (const status of Object.values(TodoStatus)) {
    const option = Component({
      type: "option",
      textContent: status,
    });
    option.value = status;
    if (status === currentStatus) {
      option.selected = true;
    }
    select.append(option);
  }

  return select;
}
