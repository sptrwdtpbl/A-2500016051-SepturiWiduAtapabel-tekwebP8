import { useState } from 'react'

function TodoForm({ onAdd }) {
  const [text, setText] = useState('')
  const [error, setError] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()

    // Validasi: input tidak boleh kosong
    if (text.trim() === '') {
      setError('Tugas tidak boleh kosong!')
      return
    }

    onAdd(text.trim())
    setText('') // kosongkan input setelah submit
    setError('')
  }

  return (
    <form onSubmit={handleSubmit} className="todo-form">
      <div className="form-row">
        <input
          type="text"
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Tambah tugas baru..."
        />
        <button type="submit" className="btn-add">
          Tambah
        </button>
      </div>
      {/* Conditional rendering: pesan error */}
      {error && <p className="error">{error}</p>}
    </form>
  )
}

export default TodoForm