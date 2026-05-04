import React, { useState, useEffect } from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'

function App() {

    const [cart, setCart] = useState(() => {
        const saved = localStorage.getItem("cart")
        return saved ? JSON.parse(saved) : []
    })

    useEffect(() => {
        localStorage.setItem("cart", JSON.stringify(cart))
    }, [cart])

    const addToCart = (product) => {
        setCart((prevCart) => {
            const exist = prevCart.find(item => item.heading === product.heading)

            if (exist) {
                return prevCart.map(item =>
                    item.heading === product.heading
                        ? { ...item, qty: item.qty + 1 }
                        : item
                )
            }

            return [...prevCart, { ...product, qty: 1 }]
        })
    }

    const removeFromCart = (heading) => {
        setCart(cart.filter(item => item.heading !== heading))
    }

    const increaseQty = (heading) => {
        setCart(cart.map(item =>
            item.heading === heading
                ? { ...item, qty: item.qty + 1 }
                : item
        ))
    }

    const decreaseQty = (heading) => {
        setCart(cart.map(item =>
            item.heading === heading && item.qty > 1
                ? { ...item, qty: item.qty - 1 }
                : item
        ))
    }

    return (
        <>
            <Navbar 
                cart={cart}
                removeFromCart={removeFromCart}
                increaseQty={increaseQty}
                decreaseQty={decreaseQty}
            />
            <Hero addToCart={addToCart} />
        </>
    )
}

export default App