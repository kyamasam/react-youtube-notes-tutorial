import { useState } from "react";

function App() {
  const [counter, setCount] = useState(0);
  
  

  // define a reusable function

  const changeCounter = (type_of_change = "+", value) => {
    if (type_of_change == "+") {
      setCount(counter + value)
    }
    else {
      setCount(counter - value)
    }
  }
  return (
    <>
      <p className="text-red-400">Notes</p>
      <p>counter {counter}</p>
      <button className="border py-2 px-2" onClick={
        () => changeCounter("+", 1)}
      >increase + </button>
      <button className="border py-2 px-2" onClick={
        () => changeCounter("-", 1)}
      >decrease - </button>
    </>
  )
}

export default App
