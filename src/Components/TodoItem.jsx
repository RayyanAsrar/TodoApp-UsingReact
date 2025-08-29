function TodoItem({ text }) {
  return (
    <li className="flex justify-between items-center border p-2 rounded">
      <span>{text}</span>
      <button className="bg-red-500 text-white px-2 py-1 rounded">
        Delete
      </button>
    </li>
  )
}

export default TodoItem
