import TodoItem from "./TodoItem"

function TodoList({ todos, onDeleteTodo , onEditTodo}) {
  return (
    <ul className="list-disc pl-5 space-y-2">
      {todos.slice().reverse().map((todo, index) => (
        <TodoItem
          key={index}
          text={todo}
          onDelete={() => onDeleteTodo(todos.length - 1 - index)} // adjust for reverse
          onEdit={(newText) => onEditTodo(todos.length - 1 - index, newText)}
        />
      ))}
    </ul>
  )
}

export default TodoList
