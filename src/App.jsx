import { useState } from 'react'
import './App.css'
import { useDispatch, useSelector } from 'react-redux'
import { decrement, increment, incrementByAmount, reset } from './redux/counterSlice';

function App() {
  // const [ count,setCount] = useState(0)

  const count = useSelector((state)=>state.counter.count);
  const dispatch = useDispatch();



  return (
    <>
      <div>
        <h1>Hello {count}</h1>
        <button onClick={()=>dispatch(increment())}>+</button>
        <button onClick={()=>dispatch(reset())}>reset</button>
        <button onClick={()=>dispatch(decrement())}>-</button>
        <button onClick={() => dispatch(incrementByAmount(5))}>
        +5
      </button>
         <button onClick={() => dispatch(incrementByAmount(10))}>
        10
      </button>

      </div>
    </>
  )
}

export default App
