import { EventHandler, Events } from "../EventHandler/EventHandler.js";

export default class Todo {
  constructor(title,description,dueDate,status = TodoStatus.Pending){
    this.id = crypto.randomUUID();
    this.title = title;
    this.description = description;
    this.dueDate = dueDate;
    this.status = status;
  }
}

export const TodoStatus = Object.freeze({
  Pending: "Pending",
  Inprogress: "Inprogress",
  Complete: "Complete"
})