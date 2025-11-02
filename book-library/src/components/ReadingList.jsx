"use client"

import { getCoverUrl } from "../services/api"
import "../styles/ReadingList.css"

export default function ReadingList({ books, onRemove, onViewDetails }) {
  if (books.length === 0) {
    return (
      <div className="reading-list-empty">
        <div className="empty-icon"></div>
        <h3>Your reading list is empty</h3>
        <p>Add some books to get started!</p>
      </div>
    )
  }

  return (
    <div className="reading-list">
      <h2>My Library ({books.length})</h2>
      <div className="reading-list-grid">
        {books.map((book) => {
          const coverUrl = getCoverUrl(book, "M")

          return (
            <div key={book.key} className="reading-list-item">
              <div className="item-cover">
                {coverUrl ? (
                  <img
                    src={coverUrl || "/placeholder.svg"}
                    alt={book.title}
                    onError={(e) => {
                      e.target.style.display = "none"
                      e.target.nextElementSibling.style.display = "flex"
                    }}
                  />
                ) : null}
                <div className="item-cover-placeholder" style={coverUrl ? { display: "none" } : {}}>
                  <span>No Cover</span>
                </div>
              </div>
              
              <div className="item-info">
                <h4 title={book.title}>{book.title}</h4>
                <p className="item-author">
                  {Array.isArray(book.author_name) 
                    ? book.author_name.join(", ") 
                    : book.author_name || "Unknown"}
                </p>
                <p className="item-year">{book.first_publish_year || "N/A"}</p>
                
                {/* Button untuk view detail */}
                <button 
                  className="btn-view-details-item" 
                  onClick={() => onViewDetails(book)}
                >
                   View Details
                </button>
                
                <button 
                  className="btn-remove-item" 
                  onClick={() => onRemove(book.key)}
                >
                  Remove
                </button>
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}