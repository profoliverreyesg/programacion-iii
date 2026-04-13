import './App.css'
import { useState } from 'react'


const App = () => {
    const [cuenta, setCuenta] = useState(0) 
    function incrementar (){
        setCuenta(cuenta + 1)
    }
    function reducir (){
        setCuenta(cuenta -1)
    }
    return (
        <>
            <button onClick={reducir}>
                -
            </button>
            {cuenta}
            <button onClick={incrementar}>
                +
            </button>
        </>
    )
}
export default App;