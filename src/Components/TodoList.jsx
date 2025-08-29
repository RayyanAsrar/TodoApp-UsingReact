import TodoItem from "./TodoItem"

function TodoList() {
  return (
    <ul className="space-y-2">
         <TodoItem text="Sample Task 1" /> 
         <TodoItem text="Sample Task 2" />
        </ul>
  )
}

export default TodoList
