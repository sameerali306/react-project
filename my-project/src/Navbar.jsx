import React, { useState } from 'react'

function Navbar() {

    const[open,setopen]=useState(false)
    const[sol,setsol]=useState(false)
    return (
        <div className='bg-[#36454F] w-full  text-white p-2 flex justify-between fixed top-0 left-0'>
            <div className='flex items-center justify-evenly w-3/4'>
                <h1 className='text-3xl'>Netlify</h1>
                <div
                onMouseEnter={()=>setopen(true)}
                onMouseLeave={()=>setopen(false)}
                style={{ display: "inline-block" }}
                >
                    <h4 className='cursor-pointer'>platform</h4>

                    {
                        open &&(
                            <div className="absolute  left-50 mt-2 w-200 bg-gray-800 text-white  rounded shadow-lg transition-all duration-400 ease-in-out flex justify-evenly">
                                <div className='bg-black w-1/2 h-full p-5'>
                                    <h1 className='text-gray-500 text-xl'>The Netlify Platform</h1>
                                    <p className='text-2xl pt-3'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Dicta, commodi?</p>
                                    <button className='text-2xl pt-3'><u>Explore the Busniness</u></button>
                                </div>
                                <div className=' w-1/2 h-full p-5'>
                                    <h1 className='text-gray-500 text-xl'>Key Features</h1>
                                    <div className='flex justify-between '>
                                        <div className=''>
                                            <button className='pt-2'><u>Agent Runner</u></button>
                                            <button className='pt-2'><u>Deploy Preview</u></button>
                                            <button className='pt-2'><u>Agent Runner</u></button>
                                            <button className='pt-2'><u>Agent Runner</u></button>
                                        </div>
                                        <div>
                                            <button className='pt-2'><u>Agent Runner</u></button>
                                            <button className='pt-2'><u>Deploy Preview</u></button>
                                            <button className='pt-2'><u>Agent Runner</u></button>
                                            <button className='pt-2'><u>Agent Runner</u></button>
                                        </div>
                                    </div>
                                </div>
                                
                            </div>
                        )
                    }
                </div>
                <div
                onMouseEnter={()=>setsol(true)}
                onMouseLeave={()=>setsol(false)}
                style={{ display: "inline-block" }}
                >
                    <h4>Solution </h4>
                    {
                        sol &&(
                            <div className="rounded-3xl absolute  left-80 mt-2 w-150 bg-gray-800 text-white shadow-lg transition-all duration-400 ease-in-out flex justify-batween">
                                <div className='bg-black w-50  p-5'>
                                    <h1 className='text-gray-500 text-xl'>Why Netlify?</h1>
                                    <button className='text-xl pt-3 font-light'><u>Customers</u></button>
                                    <button className='text-xl pt-3 font-light'><u>Agent Experience</u></button>
                                    <button className='text-xl pt-3 font-light'><u>Partner Directory</u></button>
                                </div>
                                <div className=' w-1/2 h-full p-5'>
                                    <h1 className='text-gray-500 text-xl'>Use Case</h1>
                                    <div className='flex flex-col '>
                                        <div className=''>
                                            <button className='pt-2'><u>Agent Runner</u></button><br />
                                            <button className='pt-2'><u>Deploy Preview</u></button><br />
                                            <button className='pt-2'><u>Agent Runner</u></button><br />
                                            <button className='pt-2'><u>Agent Runner</u></button><br />
                                            <button className='pt-2'><u>Agent Runner</u></button><br />
                                            <button className='pt-2'><u>Deploy Preview</u></button><br />
                                            
                                        </div>
                                        <div className='border-gray-400 border-2 w-90 mt-4'></div>
                                        <div>
                                            <p><span className='font-semibold'>Don’t see your solution?</span> We can help.</p>
                                            <button><u>Chat with a Netlify expert</u></button>
                                        </div>
                                    </div>
                                </div>
                                
                            </div>
                        )
                    }
                </div>
                <h4>Developers</h4>
                <h4>Resource</h4>
                <h4>Pricing</h4>
            </div>
            <div className='text-white flex justify-evenly p-5 items-center w-1/2 font-semibold'>
                <i className='fas fa-search text-xl text-white'></i>
                <p className='text-white'>contact</p>
                <p>Log in</p>
                <button className='bg-[#00FFFF] w-20 h-10 rounded-3xl hover:border-2 hover:border-[#00ffff] hover:bg-transparent'>Sign Up</button>
            </div>
        </div>
    )
}

export default Navbar
