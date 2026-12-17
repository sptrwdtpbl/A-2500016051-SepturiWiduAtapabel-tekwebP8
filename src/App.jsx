import { useState } from 'react'
import TodoForm from './components/TodoForm'
import TodoList from './components/TodoList'

function App() {
  // State utama disimpan di App (lifting state up)
  const [todos, setTodos] = useState([
    { id: 1, text: 'Belajar React', done: false },
    { id: 2, text: 'Mengerjakan praktikum', done: false },
  ])
  const [filter, setFilter] = useState('semua') // bonus: semua | aktif | selesai

  const addTodo = (text) => {
    const newTodo = { id: Date.now(), text, done: false }
    setTodos((prev) => [...prev, newTodo])
  }

  const toggleTodo = (id) => {
    setTodos((prev) =>
      prev.map((todo) => (todo.id === id ? { ...todo, done: !todo.done } : todo))
    )
  }

  const deleteTodo = (id) => {
    setTodos((prev) => prev.filter((todo) => todo.id !== id))
  }

  const totalCount = todos.length
  const doneCount = todos.filter((todo) => todo.done).length

  const filteredTodos = todos.filter((todo) => {
    if (filter === 'aktif') return !todo.done
    if (filter === 'selesai') return todo.done
    return true
  })

  const filters = [
    { key: 'semua', label: 'Semua' },
    { key: 'aktif', label: 'Aktif' },
    { key: 'selesai', label: 'Selesai' },
  ]

  return (
    <div className="app">
      <div className="card">
        <h1>To-Do List</h1>
        <p className="stats">
          Total: <strong>{totalCount}</strong> tugas | Selesai:{' '}
          <strong>{doneCount}</strong>
        </p>

        <TodoForm onAdd={addTodo} />

        <div className="filters">
          {filters.map((f) => (
            <button
              key={f.key}
              className={filter === f.key ? 'filter active' : 'filter'}
              onClick={() => setFilter(f.key)}
            >
              {f.label}
            </button>
          ))}
        </div>

        <TodoList
          todos={filteredTodos}
          onToggle={toggleTodo}
          onDelete={deleteTodo}
        />
      </div>
    </div>
  )
}

export default App