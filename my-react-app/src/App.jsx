import StatefulComponent from './components/StatefulComponent'
import StatelessComponent from './components/StatelessComponent'
import './index.css'

function App() {
  return (
    <div className="app">
      <h1>ДЗ 39.1 React: Stateful vs Stateless</h1>

      <StatefulComponent />

      <StatelessComponent
        title="Stateless Component"
        description="Цей компонент не має власного стану і лише відображає дані, отримані через props."
      />
    </div>
  )
}

export default App