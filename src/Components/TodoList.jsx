import TodoItem from "./TodoItem"

function TodoList({todos}) {
  return (
    <ul className="list-disc pl-5 space-y-2">
      {todos.slice().reverse().map((todo, index) => (
        <TodoItem key={index} text={todo} />
      ))}
    </ul>
  )
}

export default TodoList
