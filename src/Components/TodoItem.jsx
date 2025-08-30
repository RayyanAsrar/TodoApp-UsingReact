import { useState } from "react"

function TodoItem({ text, onDelete, onEdit }) {
  const [isEditing, setIsEditing] = useState(false)
  const [editText, setEditText] = useState(text)

  const handleSave = () => {
    onEdit(editText)
    setIsEditing(false)
  }

  return (
    <li className="flex justify-between items-center border p-4 rounded-lg">
      {isEditing ? (
        <input
          type="text"
          value={editText}
          onChange={(e) => setEditText(e.target.value)}
          className="flex-1 border rounded px-2 py-1 mr-2"
        />
      ) : (
        <span>{text}</span>
      )}

      <div className="flex gap-2">
        {isEditing ? (
          <button
            onClick={handleSave}
            className="bg-green-500 text-white px-2 py-1 rounded"
          >
            Save
          </button>
        ) : (
          <button
            onClick={() => setIsEditing(true)}
            className="bg-blue-700 text-white px-2 py-1 rounded"
          >
            Edit
          </button>
        )}
        <button
          onClick={onDelete}
          className="bg-red-500 text-white px-2 py-1 rounded"
        >
          Delete
        </button>
      </div>
    </li>
  )
}

export default TodoItem
