import React from 'react'

function Header() {
    return (
        <div className='bg-[url("./assets/image.avif")] w-full h-full bg-cover bg-center'>
            <div className='flex flex-col justify-around mx-100 h-screen'>
                <div className='flex text-4xl  mt-20 mx-25 transition-transform duration-300 hover:scale-105 '>
                    <i className="fa-brands fa-shopify text-white"></i>
                    <h2 className='text-white text-2xl'><b><i>Shopify</i></b></h2>
                </div>
                <div className='w-100 h-50   bg-white rounded-3xl shadow-2xl transition-transform duration-300 hover:scale-105 '>
                    <h2 className='text-4xl p-5 font-bold italic'><i>Your bussiness start with shopify</i></h2>
                    <p className='px-5 text-gray-500'>Try 3 days free, then US$1/month for 3 months. What are you waiting for? </p>
                </div>
                <div className='w-100 h-50   bg-black pb-5 rounded-3xl shadow-2xl transition-transform duration-300 hover:scale-105 '>
                    <h1 className='text-white text-4xl mx-10'>Start for free</h1>
                    <p className='text-2xl mx-10 text-white p-3'>You agree to receive marketing emails.</p>

                    <div className='p-5 rounded-4xl  w-full border-2 bg-gray-300 flex justify-between'>
                    <input  type="text" placeholder='Enter text' />
                    <i class='fa-solid fa-arrow-right'></i>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Header
