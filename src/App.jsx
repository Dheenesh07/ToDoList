import { useState } from 'react'
import TodoList from './components/TodoList'
import TodoForm from './components/TodoForm'
import FilterButtons from './components/FilterButtons'
import useLocalStorage from './hooks/useLocalStorage'
import './App.css'

function App() {
  const [todos, setTodos] = useLocalStorage('todos', [])
  const [filter, setFilter] = useState('all')

  const addTodo = (text) => {
    const newTodo = {
      id: Date.now(),
      text: text.trim(),
      completed: false,
      createdAt: new Date().toISOString()
    }
    setTodos([...todos, newTodo])
  }

  const toggleComplete = (id) => {
    setTodos(todos.map(todo => 
      todo.id === id ? { ...todo, completed: !todo.completed } : todo
    ))
  }

  const deleteTodo = (id) => {
    setTodos(todos.filter(todo => todo.id !== id))
  }

  const editTodo = (id, newText) => {
    setTodos(todos.map(todo => 
      todo.id === id ? { ...todo, text: newText.trim() } : todo
    ))
  }

  const clearCompleted = () => {
    setTodos(todos.filter(todo => !todo.completed))
  }

  const filteredTodos = todos.filter(todo => {
    if (filter === 'active') return !todo.completed
    if (filter === 'completed') return todo.completed
    return true
  })

  const activeTodosCount = todos.filter(todo => !todo.completed).length

  return (
    <div className="todo-app">
      <header className="app-header">
        <h1>Todo List</h1>
        <p>Get things done, one task at a time</p>
      </header>
      
      <TodoForm onAdd={addTodo} />
      
      <FilterButtons 
        filter={filter} 
        onFilterChange={setFilter}
        todosCount={todos.length}
        activeCount={activeTodosCount}
      />
      
      <TodoList 
        todos={filteredTodos}
        onToggleComplete={toggleComplete}
        onDelete={deleteTodo}
        onEdit={editTodo}
      />
      
      {todos.length > 0 && (
        <div className="todo-footer">
          <span>{activeTodosCount} items left</span>
          <button onClick={clearCompleted} className="clear-btn">
            Clear Completed
          </button>
        </div>
      )}
    </div>
  )
}

export default App