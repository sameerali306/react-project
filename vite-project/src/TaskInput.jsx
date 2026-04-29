import React, { useState } from 'react'

function TaskInput({addTask}) {
    const[text,settext]=useState("")

    const handleAdd=()=>{
        if(text.trim==="") return;
        addTask(text);
        settext("")
    };
    return (
        <div className='flex gap-2 p-4'>
            <input 
            className='border p-2 w-full rounded'
            type="text"
            placeholder='Enter your task'
            value={text}
            onChange={(e)=>settext(e.target.value)}
            />

            <button
            onClick={handleAdd}
            className='bg-blue-500 text-white px-4 py-2'
            >Add</button>
        </div>
    )
}

export default TaskInput
