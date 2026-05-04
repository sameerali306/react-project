import React from 'react'
import Card from './Card'

function Hero({ addToCart }) {

    const products = [
        {
            image: "./src/assets/beauty.jpg",
            description: "Beauty & Cosmetic",
            heading: "Premium Cosmetic Kit",
            rating: 5,
            price: "$999"
        },
        {
            image: "./src/assets/images (5).jpg",
            description: "Makeup",
            heading: "Luxury Makeup Set",
            rating: 4,
            price: "$499"
        },
        {
            image: "./src/assets/images (2).jpg",
            description: "Skin Care",
            heading: "Organic Skin Pack",
            rating: 5,
            price: "$299"
        },
        {
            image: "./src/assets/images (6).jpg",
            description: "Perfume",
            heading: "Premium Fragrance",
            rating: 4,
            price: "$199"
        },
        {
            image: "./src/assets/images (7).jpg",
            description: "Hair Care",
            heading: "Hair Treatment Kit",
            rating: 5,
            price: "$149"
        },
        {
            image: "./src/assets/images (8).jpg",
            description: "Beauty Tools",
            heading: "Professional Brush Set",
            rating: 4,
            price: "$89"
        }
    ]

    return (
        <div className='bg-gray-100 flex flex-wrap justify-center p-5 gap-5'>
            {products.map((item, index) => (
                <Card key={index} {...item} btn="Add to Cart" addToCart={addToCart} />
            ))}
        </div>
    )
}

export default Hero