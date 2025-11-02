"use client"

import { getCoverUrl } from "../services/api"
import "../styles/BookGrid.css"

export default function BookGrid({ books, onAddToMyLibrary, myLibrary, onViewDetails }) {
  if (books.length === 0) {
    return <div className="no-results">No books found. Try searching!</div>
  }

  return (
    <div className="book-grid">
      {books.map((book) => {
        const isInMyLibrary = myLibrary.some((item) => item.key === book.key)
        const coverUrl = getCoverUrl(book, "M")

        return (
          <div key={book.key} className="book-card">
            <div className="book-cover-container">
              {coverUrl ? (
                <img
                  src={coverUrl || "/placeholder.svg"}
                  alt={book.title}
                  className="book-cover"
                  onError={(e) => {
                    e.target.style.display = "none"
                    e.target.nextElementSibling.style.display = "flex"
                  }}
                />
              ) : null}
              <div className="book-cover-placeholder" style={coverUrl ? { display: "none" } : {}}>
                <span>No Cover</span>
              </div>
            </div>

            <div className="book-info">
              <h3 className="book-title" title={book.title}>
                {book.title}
              </h3>
              <p className="book-author">
                {Array.isArray(book.author_name) ? book.author_name.join(", ") : book.author_name || "Unknown Author"}
              </p>
              <p className="book-year">{book.first_publish_year || "N/A"}</p>

              <button
                className="btn-view-details"
                onClick={() => onViewDetails(book)}
                title="View book details"
              >
                 View Details
              </button>

              <button
                className={`btn-add-reading ${isInMyLibrary ? "added" : ""}`}
                onClick={() => onAddToMyLibrary(book)}
                title={isInMyLibrary ? "Remove from my library" : "Add to my library"}
              >
                {isInMyLibrary ? "✓ In Library" : "+ Add to Library"}
              </button>
            </div>
          </div>
        )
      })}
    </div>
  )
}