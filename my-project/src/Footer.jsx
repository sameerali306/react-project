import React from 'react'

function Footer() {
    return (
        <>
        <div className='w-full bg-[#0B0F14] '>
            <div className='flex justify-between  '>
            <div><h1 className=' m-10 text-4xl text-cyan-400'>Netlify</h1></div>
            <div>
                <i class='fa-brands fa-youtube text-3xl   text-gray-500  m-10'></i>
                <i class='fa-brands fa-github text-3xl    text-gray-500    m-10'></i>
                <i class='fa-brands fa-instagram text-3xl text-gray-500  m-10'></i>
                <i class='fa-brands fa-snapchat text-3xl  text-gray-500   m-10'></i>
                </div>  
            </div>
            <div className='flex justify-around gap-10'>
                <div className='text-gray-500'>
                    <h1 className='font-bold'>Product</h1>
                    <p>Agent Runner</p>
                    <p>Deploy Preview</p>
                    <p>Functions</p>
                    <p>Observability</p>
                    <p>Security</p>
                    <p>Netlify CLI</p>
                    <p>Netlify SDK</p>
                </div>
                <div className='text-gray-500 '>
                    <h1 className='font-bold'>Resourceses</h1>
                    <p>Docs</p>
                    <p>Status</p>
                    <p>Support</p>
                    <p>Developer guides</p>
                    <p>Changelog</p>
                    <p>Integrations</p>
                    <p>Guides</p>
                </div>
                
                <div className='text-gray-500 '>
                    <h1 className='font-bold'>Company</h1>
                    <p>About Us</p>
                    <p>Agent Experience</p>
                    <p>Blogs</p>
                    <p>Customers</p>
                    <p>Partners</p>
                    <p>Careers</p>
                    <p>Press</p>
                </div>
                <div className='text-gray-500 '>
                    <h1 className='font-bold'>Contact Us</h1>
                    <p>Sales</p>
                    <p>Support</p>
                    <p>Product</p>
                    
                </div>

            </div>
            <div >
            <div className='text-3xl text-gray-500 flex justify-center  mt-10'>
                <h2>Stay Update With Netlify News</h2>
                
            </div>
            <div className='flex justify-center'>
                <input type="text" className='border border-white bg-gray-800 rounded justify-center w-100 h-10 mt-3' />
                <button className='bg-cyan-400 rounded mt-3 ml-3  p-2 mb-10'>Subscribe</button>
            </div>
                <div className='w-full border border-white '></div>

                <div className='flex justify-between mt-5'>
                    <div className='text-gray-500 flex w-1/2 justify-evenly'>
                        <p>Trust Center</p>
                        <p>Privacy</p>
                        <p>GDPR/CCPA</p>
                        <p>Abuse</p>
                        <p>Cookie Setting</p>
                    </div>
                    <div className='text-gray-500 text-xl mr-5 relative'>
                        <p>2026 Netlify</p>
                        <button className='bg-cyan-400 p-5 rounded-4xl mt-15 fixed bottom-4'>Asked Netlify</button>
                    </div>
                </div>

            </div>
        </div>
        </>  
    )
}

export default Footer
