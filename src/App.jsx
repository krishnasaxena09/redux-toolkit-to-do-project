import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import AddTodo from './Component/AddTodo'
import Todos from './Component/Todos'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <h1 className="p-4 text-black bg-blue-500">hello todo </h1>

    <div className="p-4">
      <AddTodo />
      <Todos />
    </div>
    </>
  )
}

export default App
