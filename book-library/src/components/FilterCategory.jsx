"use client"

import { useState } from "react"
import "../styles/FilterCategory.css"

export default function FilterCategory({ onFilter, isLoading }) {
  const [selectedCategory, setSelectedCategory] = useState("")

//   Jenis Category : 
  const categories = [
    "Fiction",
    "Science",
    "History",
    "Biography",
    "Mystery",
    "Romance",
    "Fantasy",
    "Technology",
    "Philosophy",
    "Art",
  ]

  const handleFilter = (category) => {
    setSelectedCategory(category)
    onFilter(category)
  }

  const handleClear = () => {
    setSelectedCategory("")
    onFilter("")
  }

  return (
    <div className="filter-category">
      <h3>Filter by Category</h3>
      <div className="category-buttons">
        {categories.map((category) => (
          <button
            key={category}
            className={`category-btn ${selectedCategory === category ? "active" : ""}`}
            onClick={() => handleFilter(category)}
            disabled={isLoading}
          >
            {category}
          </button>
        ))}
      </div>
      {selectedCategory && (
        <button className="btn btn-secondary btn-small" onClick={handleClear} disabled={isLoading}>
          Clear Filter
        </button>
      )}
    </div>
  )
}
