import React from 'react'

function Hero() {
  return (
    <>
    <div className="w-full bg-black rounded-t-3xl py-20 px-6 md:px-16">
      
      {/* Heading */}
      <h1 className="text-white text-4xl md:text-6xl font-light mb-16 text-center md:text-left">
        Smarter Selling Starts Here
      </h1>

      {/* Cards Container */}
      <div className="grid gap-10 md:grid-cols-3">
        
        {/* Card 1 */}
        <div className="bg-gray-900 rounded-2xl p-6 hover:scale-105 transition duration-300">
          
          <div className="bg-white rounded-xl p-4 mb-6">
            <div className="flex items-center gap-4">
              <img src="./src/assets/pepsi.png" alt="" className="w-12 h-12 object-contain bg-gray-100 rounded" />
              <div>
                <h5 className="text-sm font-light">Tropical Fruit Tea</h5>
                <p className="text-xs text-gray-500">Quantity: 6</p>
              </div>
            </div>

            <div className="flex justify-between mt-4 text-sm">
              <div className="space-y-1">
                <p>Subtotal</p>
                <p>Shipping</p>
                <p className="font-semibold">Total</p>
              </div>
              <div className="space-y-1 text-right">
                <p>$234</p>
                <p>$10</p>
                <p className="font-semibold">$244</p>
              </div>
            </div>

            <button className="w-full bg-purple-600 text-white mt-4 py-2 rounded-lg hover:bg-purple-700 transition">
              Shop <span className="bg-white text-purple-600 px-2 rounded ml-1">Pay</span>
            </button>
          </div>

          <h2 className="text-white text-xl font-medium mb-2">
            World’s Best Checkout
          </h2>
          <p className="text-gray-400 text-sm">
            Fast, flexible, and converts 15% better than other platforms on average.
          </p>
        </div>

        {/* Card 2 */}
        <div className="bg-gray-900 rounded-2xl p-6 hover:scale-105 transition duration-300">
          
          <div className="bg-white rounded-xl p-4 flex justify-center mb-6">
            <img src="./src/assets/choclate.png" alt="" className="w-24 h-24 object-contain" />
          </div>

          <h2 className="text-white text-xl font-medium mb-2">
            Built-in AI Tools
          </h2>
          <p className="text-gray-400 text-sm">
            Get more done with AI-powered features built into every store.
          </p>
        </div>

        {/* Card 3 */}
        <div className="bg-gray-900 rounded-2xl p-6 hover:scale-105 transition duration-300 text-center">
          
          <div className="w-32 h-32 mx-auto rounded-full border-4 border-blue-600 flex flex-col justify-center items-center mb-6">
            <h4 className="text-white text-xl font-semibold">99.9%</h4>
            <p className="text-gray-300 text-sm">Uptime</p>
          </div>

          <h2 className="text-white text-xl font-medium mb-2">
            Fast & Reliable Hosting
          </h2>
          <p className="text-gray-400 text-sm">
            Our 99.9% uptime keeps your store running smoothly day and night.
          </p>
        </div>

      </div>
      <p className='text-white px-10 text-4xl py-20 '>Every Shopify plan comes with unlimited storage... <br /> and products, which means Shopify scales <br /> beautifully as your business grows.</p>
    </div>
    <div className='bg-gray-300 p-20'>
        <h1 className='text-black text-5xl ml-30 text-'>Join millions growing with Shopify</h1>
        <div className='w-150 bg-white  ml-50 mt-5 p-3 rounded-4xl border-1 border-gray-400'>
            <input type="text" placeholder='Enter Your Email' className='text-2xl ' />
            <button className='bg-black p-2 ml-43 rounded-full text-white'>Start Free Trial</button>

        </div>
           <p className='ml-80 mt-3 text-gray'>You ready to recieve shopify marketing emails</p>
    </div>
    <div>
        <h1 className='text-6xl p-20'>The Global Platform <br /> For commerce</h1>
        <div className='flex   ml-5 gap-5' >
            <div className='bg-gray-200 w-150 h-30 rounded-4xl transition-transform duration-300 hover:scale-105'>
                <h1 className='p-5 text-3xl text-black'>$1.1+ trillion</h1>
                <p className='text-gray-500 pl-5'>Total sales through Shopify worldwide.</p>
            </div>
            <div className='bg-gray-200 w-150 h-30 rounded-4xl transition-transform duration-300 hover:scale-105'>
                <h1 className='p-5 text-3xl text-black'>175+ countries</h1>
                <p className='text-gray-500 pl-5'>With businesses powered by Shopify.</p>
            </div>
        </div>
    </div>

    <div>
        <h1 className='text-6xl p-20'>Build with help by your side</h1>
        <div className='flex justify-around'>
            <div className='w-50 h-30 '>
                <img src="./src/assets/headphone.png" alt="" className='w-15 h-15'/>
                <h1 className='text-2xl'>24/7 support</h1>
                <p className='text-gray '>Our support staff and virtual help assistant are here to help.</p>
            </div>
            <div className='w-50 h-30 '>
                <img src="./src/assets/dashboard.png" alt="" className='w-15 h-15'/>
                <h1 className='text-2xl'>16K+ apps</h1>
                <p className='text-gray '>For whatever extra functionality your business might need.</p>
            </div>
            <div className='w-50 h-30 '>
                <img src="./src/assets/setting.png" alt="" className='w-15 h-15'/>
                <h1 className='text-2xl'>Online courses</h1>
                <p className='text-gray '>Lessons and tips from experts to help you succeed.</p>
            </div>
            <div className='w-50 h-30 '>
                <img src="./src/assets/user.jpg" alt="" className='w-15 h-15'/>
                <h1 className='text-2xl'>Shopify Partners</h1>
                <p className='text-gray '>Do more with commerce's largest network of <br /> partners.</p>
            </div>
        </div>
    </div>
    <div className="w-full bg-black rounded-t-3xl py-20 px-6 md:px-16">
        <h1 className="text-white text-4xl md:text-6xl font-light mb-16 text-center md:text-left">
        Smarter Selling Starts Here
      </h1>
      <div className='flex justify-between border-b-2 border-gray-600 pb-4 mb-5'>
        <h2 className='text-white text-2xl '>How Can I start mt own busniness??</h2>
      <h1 className='text-4xl text-black text-center w-10 h-10 rounded-full bg-white'>+</h1>
      </div>
      <div className='flex justify-between border-b-2 border-gray-600 pb-4 mb-5'>
        <h2 className='text-white text-2xl '>Can You Start a Busniness with money??</h2>
      <h1 className='text-4xl text-black text-center w-10 h-10 rounded-full bg-white'>+</h1>
      </div>
      <div className='flex justify-between border-b-2 border-gray-600 pb-4 mb-5'>
        <h2 className='text-white text-2xl '>How Can I start mt own busniness??</h2>
      <h1 className='text-4xl text-black text-center w-10 h-10 rounded-full bg-white'>+</h1>
      </div>
      <div className='flex justify-between border-b-2 border-gray-600 pb-4 mb-5'>
        <h2 className='text-white text-2xl '>How Can I start mt own busniness??</h2>
      <h1 className='text-4xl text-black text-center w-10 h-10 rounded-full bg-white'>+</h1>
      </div>
      <div className='flex justify-between border-b-2 border-gray-600 pb-4 mb-5'>
        <h2 className='text-white text-2xl '>How Can I start mt own busniness??</h2>
      <h1 className='text-4xl text-black text-center w-10 h-10 rounded-full bg-white'>+</h1>
      </div>
      <div className='flex justify-between border-b-2 border-gray-600 pb-4 mb-5'>
        <h2 className='text-white text-2xl '>How Can I start mt own busniness??</h2>
      <h1 className='text-4xl text-black text-center w-10 h-10 rounded-full bg-white'>+</h1>
      </div>
    </div>
    <div className='flex flex-col justify-center p-20'>
        <h1 className='text-black text-5xl ml-50 text-'>Your idea .our platform</h1>
        <div className='w-150 bg-white  ml-50 mt-5 p-3 rounded-4xl border-1 border-gray-400'>
            <input type="text" placeholder='Enter Your Email' className='text-2xl ' />
            <button className='bg-black p-2 ml-43 rounded-full text-white'>Start Free Trial</button>

        </div>
           <p className='ml-80 mt-3 text-gray'>You ready to recieve shopify marketing emails</p>
    </div>
    </>
  )
}

export default Hero