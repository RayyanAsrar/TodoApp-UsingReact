function TodoItem({ text }) {
  return (
    <li className="flex justify-between items-center border p-4 rounded-lg">
      <span>{text}</span>
      
      <div className="flex gap-2">
        <button className="bg-red-500 text-white px-2 py-1 rounded">
          Delete
        </button>
        <button className="bg-blue-700 text-white px-2 py-1 rounded">
          Edit
        </button>
      </div>
    </li>
  )
}

export default TodoItem
