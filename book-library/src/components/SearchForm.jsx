"use client"

import { useState } from "react"
import "../styles/SearchForm.css"

export default function SearchForm({ onSearch, isLoading }) {
  const [title, setTitle] = useState("")
  const [author, setAuthor] = useState("")
  const [year, setYear] = useState("")
  const [searchType, setSearchType] = useState("title")
  const [errors, setErrors] = useState({})

  const validateForm = () => {
    const newErrors = {}

    if (!title.trim() && !author.trim()) {
      newErrors.search = "Please enter title or author"
    }
    if (year && isNaN(year)) {
      newErrors.year = "Year must be a number"
    }
    if (year && (year < 1000 || year > new Date().getFullYear())) {
      newErrors.year = `Year must be between 1000 and ${new Date().getFullYear()}`
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = (e) => {
    e.preventDefault()

    if (!validateForm()) return

    const query = searchType === "title" ? title : author
    onSearch({ query, searchType, year })
  }

  const handleReset = () => {
    setTitle("")
    setAuthor("")
    setYear("")
    setSearchType("title")
    setErrors({})
  }

  return (
    <form className="search-form" onSubmit={handleSubmit}>
      <div className="form-group">
        <label htmlFor="search-type">Search By:</label>
        <select
          id="search-type"
          value={searchType}
          onChange={(e) => setSearchType(e.target.value)}
          className="form-control"
        >
          <option value="title">Title</option>
          <option value="author">Author</option>
        </select>
      </div>

      {searchType === "title" ? (
        <div className="form-group">
          <label htmlFor="title">Book Title:</label>
          <input
            id="title"
            type="text"
            placeholder="Enter book title..."
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="form-control"
            required
          />
        </div>
      ) : (
        <div className="form-group">
          <label htmlFor="author">Author Name:</label>
          <input
            id="author"
            type="text"
            placeholder="Enter author name..."
            value={author}
            onChange={(e) => setAuthor(e.target.value)}
            className="form-control"
            required
          />
        </div>
      )}

      <div className="form-group">
        <label htmlFor="year">Publication Year (Optional):</label>
        <input
          id="year"
          type="number"
          placeholder="e.g., 2020"
          value={year}
          onChange={(e) => setYear(e.target.value)}
          className="form-control"
          min="1000"
          max={new Date().getFullYear()}
        />
      </div>

      {errors.search && <span className="error-message">{errors.search}</span>}
      {errors.year && <span className="error-message">{errors.year}</span>}

      <div className="form-actions">
        <button type="submit" className="btn btn-primary" disabled={isLoading}>
          {isLoading ? "Searching..." : "Search Books"}
        </button>
        <button type="button" className="btn btn-secondary" onClick={handleReset} disabled={isLoading}>
          Reset
        </button>
      </div>
    </form>
  )
}
