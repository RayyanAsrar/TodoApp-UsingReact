import { useState } from 'react'
import   Header from './Components/Header'
import   TodoInput from './Components/TodoInput'
import   TodoList from './Components/TodoList'
import   TodoItem from './Components/TodoItem'


function App() {
  let [todos, setTodos] = useState([])

  const addTodo = (newTodo) => { 
    if(newTodo.trim() == "") return;
    setTodos([...todos,newTodo])
  }
  

  return (
    <>
      <div className="p-6 max-w-md mx-auto">
      <Header />
      <TodoInput onAddTodo={addTodo} />
      <TodoList todos={todos} />
    </div>
     
    </>
  )
}

export default App
