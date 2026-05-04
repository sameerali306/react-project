import React from 'react'

function Card2({ range, setRange, categories, setCategories }) {

  const categoryList = ["Beauty", "Clothing", "Electronics", "Shoes", "Accessories"]

  const handleCategory = (item) => {
    if (categories.includes(item)) {
      setCategories(categories.filter(c => c !== item))
    } else {
      setCategories([...categories, item])
    }
  }

  const reset = () => {
    setRange(500)
    setCategories([])
  }

  return (
    <div className="bg-white rounded-2xl shadow-md p-5 w-full md:w-72">
      
      {/* Header */}
      <div className="flex justify-between items-center mb-4">
        <h2 className="font-bold text-lg">Filter</h2>
        <button 
          onClick={reset}
          className="text-sm text-blue-500 hover:underline"
        >
          Reset
        </button>
      </div>

      {/* Categories */}
      <div>
        <h1 className="text-md font-semibold mb-2">Categories</h1>

        {categoryList.map((item, i) => (
          <div key={i} className="flex items-center gap-2 mb-2">
            <input 
              type="checkbox"
              checked={categories.includes(item)}
              onChange={() => handleCategory(item)}
              className="accent-gray-500"
            />
            <label className="text-gray-700 text-sm">{item}</label>
          </div>
        ))}
      </div>

      <div className="border-t my-4"></div>

      {/* Price */}
      <div>
        <h1 className="font-semibold mb-2">Price Range</h1>

        <input
          type="range"
          min="0"
          max="1000"
          value={range}
          onChange={(e) => setRange(Number(e.target.value))}
          className="w-full accent-gray-500"
        />

        <p className="text-sm text-gray-700 mt-2">
          Up to <span className="font-semibold">${range}</span>
        </p>
      </div>
    </div>
  )
}

export default Card2