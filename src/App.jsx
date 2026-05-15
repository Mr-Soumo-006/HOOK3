import { useRef, useState } from "react"



function App() {

  const myRef = useRef(0)
  const [count,SetCount]=useState(0)
  const prevCount=useRef(count)
/* 
obj={
roll:"101"
Name:"Soumo Naskar"
}
obj.roll
obj.Name
*/
//console.log(myRef)
  return (
    <>
      <h1>This is useRef Hook</h1>
      <h2>My reference is : {myRef.current}</h2>
      <h2>The current Count is: {count.current}</h2>
      <h2>The previous Count is: {prevCount.current}</h2>
      <button onClick={()=>SetCount(count+1)}>Increment</button>
      
    </>
  )
}

export default App
