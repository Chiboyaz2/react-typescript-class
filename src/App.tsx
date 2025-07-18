import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

interface People {
  name: string
  phone: string
}

function App() {
  const [inputVal, setInputVal] = useState('')

  const [listArray, setListArray ] = useState<any>([])


  // const dataSetList = [
  //   "item 1",
  //   "item 2",
  //   "item 3",
  //   "item 4",
  //   "item 5",
  //   "item 6",
  // ]

  // const dataSetList2 = [
  //   {name: "Wale", phone: "080123456789", },
  //   {name: "John", phone: "080453456789", },
  //   {name: "Smith", phone: "0801783456789", },
  //   {name: "Doe", phone: "080123886789", },
  //   {name: "Jane", phone: "080123766789", },
  // ]

  // const singleData = {"name": "Greg", "phone": "080129906789", }

  // const sortedPeople = dataSetList2.filter((item) => item.name !== "Wale")

  const handleSubmit = (e) => {
    e.preventDefault()
    setListArray([...listArray, inputVal]);
    setInputVal('')
  }

  const deleteItem = (selectedItem) => {
    setListArray(listArray.filter((item) => item !== selectedItem))
  }

  return (
    <>
       <p>List of Todos</p>
       {/* <div>
        {sortedPeople.map((item, index) => {
          return (
            <>
            <p>{item.name}</p>
            <p>{item.phone}</p>
            </>
          )
        })}
       </div> */}
       {/* <div>Single Person</div>
       {singleData.name} :  {singleData.phone} */}

       <form onSubmit={handleSubmit}>
        <input type='text' value={inputVal} 
        placeholder='type name...' 
        onChange={(e) => setInputVal(e.target.value)}
         /> 

         <button type='submit'> submit</button>

       </form>

       <div>
        {listArray.map((item, index) => {
          return (
            <>
            <li>
              {item}
            </li>
            <button onClick={() => deleteItem(item)}>remove</button>
            </>
          )
        })}
       </div>
    </>
  )
}

export default App
