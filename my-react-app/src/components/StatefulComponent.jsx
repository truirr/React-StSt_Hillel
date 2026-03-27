import { useState } from 'react'

function StatefulComponent() {
  const [count, setCount] = useState(0)

  const increment = () => {
    setCount(count + 1)
  }

  const decrement = () => {
    setCount(count - 1)
  }

  return (
    <div className="card">
      <h2>Stateful Component</h2>
      <p>Поточне значення: {count}</p>
      <div className="buttons">
        <button onClick={increment}>Збільшити</button>
        <button onClick={decrement}>Зменшити</button>
      </div>
    </div>
  )
}

export default StatefulComponent