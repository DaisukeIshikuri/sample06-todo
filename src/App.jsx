import { useState, useEffect } from 'react'

const FILTERS = [
  { key: 'all', label: 'すべて' },
  { key: 'active', label: '未完了' },
  { key: 'completed', label: '完了済み' },
]

function App() {
  const [todos, setTodos] = useState(() => {
    const saved = localStorage.getItem('todos')
    return saved ? JSON.parse(saved) : []
  })
  const [input, setInput] = useState('')
  const [filter, setFilter] = useState('all')

  useEffect(() => {
    localStorage.setItem('todos', JSON.stringify(todos))
  }, [todos])

  function addTodo(e) {
    e.preventDefault()
    const text = input.trim()
    if (!text) return
    setTodos([...todos, { id: Date.now(), text, done: false }])
    setInput('')
  }

  function toggleTodo(id) {
    setTodos(todos.map(t => t.id === id ? { ...t, done: !t.done } : t))
  }

  function deleteTodo(id) {
    setTodos(todos.filter(t => t.id !== id))
  }

  function clearCompleted() {
    setTodos(todos.filter(t => !t.done))
  }

  const filtered = todos.filter(t => {
    if (filter === 'active') return !t.done
    if (filter === 'completed') return t.done
    return true
  })


  const activeCount = todos.filter(t => !t.done).length

  return (
    <div className="min-h-screen bg-gray-100 flex flex-col items-center pt-16 px-4">
      <h1 className="text-5xl font-thin text-gray-400 tracking-widest mb-8">TODO</h1>

      <form onSubmit={addTodo} className="w-full max-w-lg mb-4">
        <input
          type="text"
          value={input}
          onChange={e => setInput(e.target.value)}
          placeholder="やることを入力..."
          className="w-full px-5 py-4 rounded-lg shadow bg-white text-gray-700 placeholder-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-300"
        />
      </form>

      <div className="w-full max-w-lg bg-white rounded-lg shadow overflow-hidden">
        {filtered.length === 0 ? (
          <p className="text-center text-gray-300 py-8">Todoはありません</p>
        ) : (
          <ul>
            {filtered.map(todo => (
              <li
                key={todo.id}
                className="flex items-center px-5 py-4 border-b border-gray-100 group"
              >
                <button
                  onClick={() => toggleTodo(todo.id)}
                  className={`w-6 h-6 rounded-full border-2 flex items-center justify-center mr-4 flex-shrink-0 transition-colors ${
                    todo.done
                      ? 'border-green-400 bg-green-400'
                      : 'border-gray-300 hover:border-green-300'
                  }`}
                >
                  {todo.done && (
                    <svg className="w-3 h-3 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                    </svg>
                  )}
                </button>
                <span className={`flex-1 text-gray-700 ${todo.done ? 'line-through text-gray-300' : ''}`}>
                  {todo.text}
                </span>
                <button
                  onClick={() => deleteTodo(todo.id)}
                  className="text-gray-300 hover:text-red-400 opacity-0 group-hover:opacity-100 transition-opacity ml-4"
                >
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </li>
            ))}
          </ul>
        )}

        <div className="flex items-center justify-between px-5 py-3 text-sm text-gray-400">
          <span>残り {activeCount} 件</span>
          <div className="flex gap-2">
            {FILTERS.map(({ key, label }) => (
              <button
                key={key}
                onClick={() => setFilter(key)}
                className={`px-2 py-1 rounded transition-colors ${
                  filter === key
                    ? 'text-blue-500 border border-blue-300'
                    : 'hover:text-gray-600'
                }`}
              >
                {label}
              </button>
            ))}
          </div>
          <button
            onClick={clearCompleted}
            className="hover:text-gray-600 transition-colors"
          >
            完了済みを削除
          </button>
        </div>
      </div>
    </div>
  )
}

export default App
