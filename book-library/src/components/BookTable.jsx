"use client"

import { Link } from "react-router-dom"
import { getCoverUrl } from "../services/api"
import "../styles/BookTable.css"

export default function BookTable({ books, onAddToReadingList, readingList }) {
  if (books.length === 0) {
    return <div className="no-results">No books found. Try searching!</div>
  }

  return (
    <div className="table-container">
      <table className="books-table">
        <thead>
          <tr>
            <th>Cover</th>
            <th>Title</th>
            <th>Author</th>
            <th>Year</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {books.map((book) => {
            const isInReadingList = readingList.some((item) => item.key === book.key)
            const coverUrl = getCoverUrl(book.cover_i, "S")

            return (
              <tr key={book.key} className="book-row">
                <td className="cover-cell">
                  <img
                    src={coverUrl || "/placeholder.svg"}
                    alt={book.title}
                    className="book-cover"
                    onError={(e) => {
                      e.target.src = "/abstract-book-cover.png"
                    }}
                  />
                </td>
                <td className="title-cell">
                  <Link to={`/book/${book.key}`} className="book-link">
                    {book.title}
                  </Link>
                </td>
                <td className="author-cell">{book.author_name ? book.author_name.join(", ") : "Unknown"}</td>
                <td className="year-cell">{book.first_publish_year || "N/A"}</td>
                <td className="actions-cell">
                  <button
                    className={`btn btn-small ${isInReadingList ? "btn-remove" : "btn-add"}`}
                    onClick={() => onAddToReadingList(book)}
                    title={isInReadingList ? "Remove from reading list" : "Add to reading list"}
                  >
                    {isInReadingList ? "✓ Added" : "+ Add"}
                  </button>
                </td>
              </tr>
            )
          })}
        </tbody>
      </table>
    </div>
  )
}
