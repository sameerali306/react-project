import './index.css'
import React, { useState } from 'react'

function App() {
 const [color,setcolor]=useState()
function ColorRed() {
  setcolor("red")

  

}
function ColorBlue() {
  setcolor("blue")
  console.log("red");
  

}

  return (
    <div className="container" style={{background:color}}>
      
      <button className="red" id="red" onClick={ColorRed}>Red</button>
      <button className="blue" id="blue" onClick={ColorBlue}>Blue</button>
    </div>
  )
}

export default App
