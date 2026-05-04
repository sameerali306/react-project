import React from 'react'

function Card(props) {
    return (
        <div className='w-full sm:w-64 md:w-72 bg-white rounded-3xl shadow-lg hover:scale-105 transition-transform duration-500'>
            
            <img 
                className='w-full h-48 object-cover rounded-t-3xl' 
                src={props.image} 
                alt="product" 
            />

            <p className='px-4 text-gray-400 mt-3'>{props.description}</p>

            <h1 className='px-4 text-lg font-bold mt-1'>{props.heading}</h1>

            {/* Rating */}
            <div className='flex gap-1 px-4 mt-2'>
                {[...Array(5)].map((_, index) => (
                    <i
                        key={index}
                        className={
                            index < props.rating
                            ? "fa-solid fa-star text-yellow-500"
                            : "fa-solid fa-star text-gray-300"
                        }
                    ></i>
                ))}
            </div>

            <p className='px-4 mt-2 font-semibold'>{props.price}</p>

            <button  
                onClick={() => props.addToCart(props)}
                className='px-6 py-2 rounded-xl mb-5 text-white bg-black w-[80%] mx-auto block mt-3'>
                {props.btn}
            </button>

        </div>
    )
}

export default Card