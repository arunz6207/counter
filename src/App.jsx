import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  function increaseCount() {
    setCount(count + 1)
    setCount(prev => prev + 1)
  }

  return (
    <>
      <h2>{count}</h2>
      <button onClick={increaseCount}> Click to increase</button>
      <button onClick={decreaseCount}> Click to decrease</button>
    </>
  )
}
      

export default App
