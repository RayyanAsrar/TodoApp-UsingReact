import { useState } from "react"
import Header from "./components/Header"
import TodoInput from "./components/TodoInput"
import TodoList from "./components/TodoList"

function App() {
  const [todos, setTodos] = useState([])

  const addTodo = (newTodo) => {
    if (newTodo.trim() === "") return
    setTodos([...todos, newTodo])
  }
  const editTodo = (indexToEdit, newText) => {
  setTodos(
    todos.map((todo, index) =>
      index === indexToEdit ? newText : todo
    )
  )
}


  const deleteTodo = (indexToDelete) => {
    setTodos(todos.filter((_, index) => index !== indexToDelete))
  }

  return (
    <div className="p-6 max-w-md mx-auto">
      <Header />
      <TodoInput onAddTodo={addTodo} />
      <TodoList todos={todos} onDeleteTodo={deleteTodo}  onEditTodo={editTodo} />
    </div>
  )
}

export default App
