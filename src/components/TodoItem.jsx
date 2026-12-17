function TodoItem({ todo, onToggle, onDelete }) {
  return (
    <li className="todo-item">
      <input
        type="checkbox"
        checked={todo.done}
        onChange={() => onToggle(todo.id)}
      />
      {/* Conditional styling: coret teks jika selesai */}
      <span className={todo.done ? 'text done' : 'text'}>{todo.text}</span>
      <button className="btn-delete" onClick={() => onDelete(todo.id)}>
        Hapus
      </button>
    </li>
  )
}

export default TodoItem