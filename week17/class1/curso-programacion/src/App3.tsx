import './App.css'
import { useState } from 'react'

function App() {
  const [cuenta, setCuenta] = useState(0);
  
  function incrementarCuenta () {
    setCuenta(cuenta + 1)
  }

  function reducirCuenta () {
    setCuenta(cuenta - 1)
  }

  return (
    <>
      <button onClick={incrementarCuenta}>+</button>
      <div>{cuenta}</div>
      <button onClick={reducirCuenta}>-</button>
    </>
  )
}

export default App
