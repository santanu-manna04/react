import { useState } from 'react'
import './index.css'
import './App.css'

function App() {

  let [counterValue, setCounterValue] = useState(5);
  const increaseCount = ()=>{
    if(counterValue < 20){
    setCounterValue(counterValue + 1);
    }
  }
  const decreaseCount = ()=>{
    if(counterValue > 0){
    setCounterValue(counterValue - 1);
    }
  }

  return (

    <>
    <h1>Counter App</h1>
    <h3>Current count: {counterValue}</h3>
    <button onClick={increaseCount}>Add value {counterValue}</button>
    <br/>
    <button onClick={decreaseCount}>Remove value {counterValue}</button>
    </>
  )
}

export default App
