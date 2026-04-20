export class EventHandler {
  static #events = {};

  static Subscribe(event, callback){
    if(!this.#events[event]){
      this.#events[event] = [];
    }
    this.#events[event].push(callback);
  }
  
  static Unsubscribe(event, callback){
    const list = this.#events[event];
    if(!list) return;

    const idx = list.indexOf(callback);
    if(idx !== -1){
      list.splice(idx,1);
    }
  }
  
  static Notify(event, data){
    if(!this.#events[event]){
      return;
    }
    const callbackList = this.#events[event];
    [...callbackList].forEach(callback => callback(data));
  }
}

export const Events = Object.freeze({
  TodoChange: "TodoChange",
  RemoveTodo: "RemoveTodo",
  AddTodo: "AddTodo",
  ProjectChange: "ProjectChange",
}) 