import React, { useState } from 'react'

function Footer() {
    const[open,setopen]=useState("")
    return (
        <>
        <div className='bg-black p-20 flex '>
            <i className="fa-brands fa-shopify text-white  text-6xl"></i>
            <div className='flex justify-evenly text-white w-300 mt-5' >
                <select value={open} onChange={(e) => setopen(e.target.value)} className='bg-black'>
                       <option value="option1">Pakistan|English</option>
                       <option value="option2" className='text-white'>
                        <h2>Austerlia|Hindi</h2>
                        
                       </option>
                       <option value="option3" className='text-white'>
                        <h2>India|Hindi</h2>
                       
                       </option>
                       <option value="option4">
                        <h2>South Aferica|English</h2>
                       
                       </option>
                       
                       <option value="option5">
                        <h2>America|English</h2>
                       
                       </option>
                       
                       <option value="option6">
                        <h2>Iran|irani</h2>
                       
                       </option>
                </select>
                <p className='text-gray-400'>Term of Service</p>
                <p className='text-gray-400'>Sitemap</p>
                <p className='text-gray-400'>Privacy Policy</p>
                <p className='text-gray-400'>Your Privacy Choice</p>
            </div>
        </div>
       

        </>
    )
}

export default Footer
