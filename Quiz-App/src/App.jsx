
import { useState } from 'react'
import './index.css'

const Qestion=[
  {Questiontext:"what is the capital of pakistan??",
    AnswereOption:[
      {AnswereText:"NewYork", isCorrect:false},
      {AnswereText:"Gilgit", isCorrect:false},
      {AnswereText:"Islamabad", isCorrect:true},
      {AnswereText:"Japan", isCorrect:false},
    ]},
     {Questiontext:"The meaning of solo is??",
    AnswereOption:[
      {AnswereText:"Alone", isCorrect:true},
      {AnswereText:"Indivical", isCorrect:false},
      {AnswereText:"SomeOne", isCorrect:false},
      {AnswereText:"Other", isCorrect:false},
    ]},
    {Questiontext:"whois the ceo of tesla??",
    AnswereOption:[
      {AnswereText:"Jeff Bezof", isCorrect:false},
      {AnswereText:"Elon mask", isCorrect:true},
      {AnswereText:"bill gate", isCorrect:false},
      {AnswereText:"Ali", isCorrect:false},
    ]},
     {Questiontext:"what is the capital of india??",
    AnswereOption:[
      {AnswereText:"Mumbai", isCorrect:false},
      {AnswereText:"Delhi", isCorrect:true},
      {AnswereText:"Karachi", isCorrect:false},
      {AnswereText:"mosko", isCorrect:false},
    ]},

]


function App() {
  const[currentquestion, setcurrentquestion]=useState(0)
  const [answered,setanswered]=useState(false)
  const[selectedAnswered,setselectedAnswered]=useState(null)
  const[score,setscore]=useState(0)
  const NextQuestion=()=>{
    setanswered(false)
  setselectedAnswered(null)
  setcurrentquestion(currentquestion + 1)
}
function handleAnswereOption(index , isCorrect) {
  setanswered(true)
  setselectedAnswered(index)

  if (isCorrect) {
    setscore(score + 1)
  }
}

  return (
    <>
    <div className='flex justify-center items-center h-screen'>
      <div className='w-full max-w-lg  bg-white p-5 rounded shadow-lg'>
        <div className='p-2 border text-center  font-bold  mb-2 text-xl'>Quiz App</div>
        <div>{Qestion[currentquestion].Questiontext}</div>
        {Qestion[currentquestion].AnswereOption.map((option,index)=>{
         return <button 
         onClick={()=> handleAnswereOption(index , option.isCorrect)}
         className={`${option.isCorrect?"bg-green-300":selectedAnswered===index?"bg-red-200" :""} w-full p-2  mt-2 block rounded border`}
         key={index}>{option.AnswereText}</button>
        })}
        <button className={`${answered?"w-full bg-green-500":"w-full bg-green-200"} block  text white p-2 rounded`} disabled={answered ? "" : "disabled"} onClick={NextQuestion}>Next Qestion</button>
        <p className='text-center text-gray-400 text-sm'>Qestion {currentquestion +1} of {Qestion.length}</p>
      </div>
    </div>
     
    </>
  )
}

export default App
