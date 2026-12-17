import TodoItem from './TodoItem'

function TodoList({ todos, onToggle, onDelete }) {
  // Conditional rendering: list kosong
  if (todos.length === 0) {
    return <p className="empty">Belum ada tugas</p>
  }

  return (
    <ul className="todo-list">
      {todos.map((todo) => (
        <TodoItem
          key={todo.id}
          todo={todo}
          onToggle={onToggle}
          onDelete={onDelete}
        />
      ))}
    </ul>
  )
}

export default TodoList