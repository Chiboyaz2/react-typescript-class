import { useState } from "react"

const Counter = () => {
   const [count, setCount] = useState(0)

   function AddOne() {
    setCount (count + 1)
   }

   function MinusThree() {
    setCount (count - 3)
   }
   

    return (
        <div> 
            <p>Count: {count}</p>
            <button onClick={AddOne}
            className="btn" 
            id="red">
                Add 1
            </button>

            <button className="btn " onClick={MinusThree}>Minus 3 </button>
        </div>
    )
}

export default Counter
