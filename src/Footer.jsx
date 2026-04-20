import React, { useState } from 'react'

function Footer() {
    const[open,setopen]=useState(false)
    return (
        <>
        <div className='bg-black p-20 flex '>
            <i className="fa-brands fa-shopify text-white  text-6xl"></i>
            <div className='flex justify-evenly text-white w-300 mt-5' >
                <select name="" id="">
                <option value="country"><p className='text-white '><i class="fa-solid fa-circle text-xs"
                onClick={()=>setopen(!open)}></i> 
                pakistan|English</p></option>
                
                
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
