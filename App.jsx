import React from 'react'
import { useDispatch, useSelector } from 'react-redux'

function App() {
  const count=useSelector((state)=>state.value);
  const dispatch=useDispatch();
  return (
    <div>
      <h2>{count}</h2>
      <button onClick={()=>dispatch({type:"INCREMENT"})}>+</button>
      <button onClick={()=>dispatch({type:"DECREMENT"})}>-</button>
            <button onClick={()=>dispatch({type:"RESET"})}>reset</button>

    </div>
  )
}

export default App
