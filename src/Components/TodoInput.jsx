import { useState } from "react";

function TodoInput({ onAddTodo }) {
  const [text, setText] = useState("")  

const handleAdd = () => {
  onAddTodo(text);
  setText("");
}


  return (
      <div className="flex gap-2 mb-4">
      <input
        type="text"
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Enter a task"
        className="flex-1 border rounded px-2 py-1"
      />
      <button
        onClick={handleAdd}
        className="bg-blue-500 text-white px-3 py-1 rounded"
      >
        Add
      </button>
    </div>
  )
}

export default TodoInput
