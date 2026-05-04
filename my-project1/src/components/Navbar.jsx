import React, { useState } from 'react'

function Navbar({ cart, removeFromCart, increaseQty, decreaseQty }) {

    const [open, setOpen] = useState(false)
    const [showCart, setShowCart] = useState(false)

    const total = cart.reduce((acc, item) => {
        return acc + (parseFloat(item.price.replace('$','')) * item.qty)
    }, 0)

    return (
        <div className='flex flex-wrap md:flex-nowrap justify-between px-5 md:px-10 pt-5 border-b items-center sticky top-0 bg-white shadow-md z-50 pb-5'>
            
            <h1 className='text-2xl md:text-3xl font-bold'>ShopUI</h1>

            {/* Mobile menu */}
            <button 
                className='md:hidden text-2xl'
                onClick={() => setOpen(!open)}>
                <i className='fa-solid fa-bars'></i>
            </button>

            {/* Search */}
            <div className={`w-full md:w-auto mt-3 md:mt-0 ${open ? 'block' : 'hidden'} md:block`}>
                <input  
                    type="text" 
                    placeholder='Search product' 
                    className='bg-gray-100 p-2 w-full md:w-80 rounded-3xl' 
                />
            </div>

            {/* Icons */}
            <div className={`flex gap-5 md:gap-10 mt-3 md:mt-0 text-xl ${open ? 'flex' : 'hidden'} md:flex`}>
                
                <i className="fa-regular fa-user hover:bg-gray-300 p-2 rounded-full"></i>

                {/* Cart */}
                <div className="relative">
                    <i 
                        onClick={() => setShowCart(!showCart)}
                        className="fa-solid fa-cart-shopping cursor-pointer hover:bg-gray-300 p-2 rounded-full">
                    </i>

                    {/* Count */}
                    <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs px-2 rounded-full">
                        {cart.length}
                    </span>

                    {/* Dropdown */}
                    {showCart && (
                        <div className="absolute right-0 mt-2 bg-white shadow-lg p-4 w-72 rounded-lg z-50 max-h-80 overflow-y-auto">
                            
                            {cart.length === 0 ? (
                                <p>No items</p>
                            ) : (
                                <>
                                    {cart.map((item, index) => (
                                        <div key={index} className="border-b py-2">
                                            
                                            <p className="text-sm font-bold">{item.heading}</p>
                                            <p className="text-xs text-gray-500">{item.price}</p>

                                            {/* Quantity */}
                                            <div className="flex items-center gap-2 mt-1">
                                                <button onClick={() => decreaseQty(item.heading)} className="px-2 bg-gray-200">-</button>
                                                <span>{item.qty}</span>
                                                <button onClick={() => increaseQty(item.heading)} className="px-2 bg-gray-200">+</button>
                                            </div>

                                            {/* Remove */}
                                            <button 
                                                onClick={() => removeFromCart(item.heading)}
                                                className="text-red-500 text-xs mt-1">
                                                Remove
                                            </button>
                                        </div>
                                    ))}

                                    <div className="mt-3 font-bold">
                                        Total: ${total.toFixed(2)}
                                    </div>
                                </>
                            )}
                        </div>
                    )}
                </div>
            </div>
        </div>
    )
}

export default Navbar