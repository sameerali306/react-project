import { useState } from "react";
import Header from "./Header";
import TaskInput from "./TaskInput";
function App() {
  const[task,settask]=useState([])

  const addTask=(text)=>{
    const newTask={
      id:Date.now(),
      text,
      completed:false,
    };
    settask([...task,newTask])
  }
  return(
    <>
    <Header/>
    <TaskInput addTask={addTask}/>
    </>
  )
}
export default App;