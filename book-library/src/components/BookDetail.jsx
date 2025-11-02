"use client"

import { useState, useEffect } from "react"
import { useParams, useNavigate } from "react-router-dom"
import { getBookDetails, getCoverUrl } from "../services/api"
import "../styles/BookDetail.css"

export default function BookDetail({ onAddToReadingList, readingList }) {
  const { bookId } = useParams()
  const navigate = useNavigate()
  const [book, setBook] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    const fetchDetails = async () => {
      try {
        setLoading(true)
        const data = await getBookDetails(bookId)
        setBook(data)
      } catch (err) {
        setError("Failed to load book details")
        console.error(err)
      } finally {
        setLoading(false)
      }
    }

    fetchDetails()
  }, [bookId])

  if (loading) return <div className="loading">Loading book details...</div>
  if (error) return <div className="error">{error}</div>
  if (!book) return <div className="error">Book not found</div>

  const isInReadingList = readingList.some((item) => item.key === `/works/${bookId}`)
  const coverUrl = getCoverUrl(book.covers?.[0], "M")

  return (
    <div className="book-detail">
      <button className="btn-back" onClick={() => navigate("/")}>
        ← Back to Search
      </button>

      <div className="detail-container">
        <div className="detail-cover">
          <img
            src={coverUrl || "/placeholder.svg"}
            alt={book.title}
            className="detail-image"
            onError={(e) => {
              e.target.src = "/abstract-book-cover.png"
            }}
          />
        </div>

        <div className="detail-info">
          <h1>{book.title}</h1>

          <div className="detail-meta">
            <p>
              <strong>Author(s):</strong> {book.authors?.map((a) => a.name).join(", ") || "Unknown"}
            </p>
            <p>
              <strong>First Published:</strong> {book.first_publish_date || "Unknown"}
            </p>
            <p>
              <strong>Edition Count:</strong> {book.edition_count || "N/A"}
            </p>
          </div>

          {book.description && (
            <div className="detail-description">
              <h3>Description</h3>
              <p>{typeof book.description === "string" ? book.description : book.description.value}</p>
            </div>
          )}

          {book.subjects && book.subjects.length > 0 && (
            <div className="detail-subjects">
              <h3>Subjects/Categories</h3>
              <div className="subjects-list">
                {book.subjects.slice(0, 10).map((subject, idx) => (
                  <span key={idx} className="subject-tag">
                    {subject}
                  </span>
                ))}
              </div>
            </div>
          )}

          <button
            className={`btn btn-large ${isInReadingList ? "btn-remove" : "btn-add"}`}
            onClick={() =>
              onAddToReadingList({
                key: `/works/${bookId}`,
                title: book.title,
                author_name: book.authors?.map((a) => a.name) || ["Unknown"],
                cover_i: book.covers?.[0],
                first_publish_year: book.first_publish_date?.split("-")[0],
              })
            }
          >
            {isInReadingList ? "✓ Remove from Reading List" : "+ Add to Reading List"}
          </button>
        </div>
      </div>
    </div>
  )
}
