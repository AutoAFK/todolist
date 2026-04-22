export default class Project{
  constructor(name){
    this.id = crypto.randomUUID();
    this.name = name;
    this.todos = new Map();
  }
  
  addTodo(todo){
    this.todos.set(todo.id, todo);
  }
  
  deleteTodo(todoId){
    this.todos.delete(todoId);
  }
  
  updateTodo(todoId,updates){
    const todo = this.todos.get(todoId);
    if(!todo) return;

    const {id,...safeUpdates} = updates;
    Object.assign(todo,safeUpdates);
  }
  
  /**
   * @returns {Array<Todo>}
   */
  getAllTodos(){
    return Array.from(this.todos.values());
  }
}